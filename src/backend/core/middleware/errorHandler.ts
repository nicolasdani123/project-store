import { ErrorRequestHandler, Request, Response, NextFunction } from "express";
import AppError from "./appError";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import getDbNow from "../helpers/date.helper";

const errorHandler: ErrorRequestHandler = async (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  const date = await getDbNow();
  const baseResponse = {
    status: false,
    message: "Erro no servidor",
    errors: [],
    code: 500,
    path: req.originalUrl,
    method: req.method,
    timestamp: date,
  };

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      ...baseResponse,
      message: err.message,
      code: err.statusCode,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({
        ...baseResponse,
        message: "Dado já existente",
        code: 409,
      });
    }
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      ...baseResponse,
      message: "Dados inválidos",
      code: 400,
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  return res.status(500).json(baseResponse);
};

export default errorHandler;
