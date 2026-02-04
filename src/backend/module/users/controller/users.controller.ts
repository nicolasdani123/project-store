import getDbNow from "../../../core/helpers/date.helper";
import {
  createUserSchema,
  idUserSchema,
  updateUserSchema,
} from "../schema/users.schema";
import UserService from "../service/users.service";
import { Request, Response } from "express";

class UsersController {
  constructor(private readonly service: UserService) {}

  async findAllUsers(req: Request, res: Response): Promise<void> {
    const users = await this.service.findAllUsers();
    res.status(200).json({
      status: true,
      message: "Listado com succeso",
      data: users,
      timestamp: await getDbNow(),
    });
  }

  async findById(req: Request, res: Response): Promise<void> {
    const id = req.params.id;
    const idParsed = idUserSchema.parse(id);
    const users = await this.service.findByIdUsers(idParsed);

    res.status(200).json({
      status: true,
      message: `Usuario ${idParsed} listado  com succeso`,
      data: users,
      timestamp: await getDbNow(),
    });
  }

  async createUsers(req: Request, res: Response): Promise<void> {
    const body = req.body;
    const payload = createUserSchema.parse(body);
    const users = await this.service.createUsers(payload);
    res.status(201).json({
      status: true,
      message: "Usuario criado com succeso",
      data: users,
      timestamp: await getDbNow(),
    });
  }

  async updateUsers(req: Request, res: Response): Promise<void> {
    const id = req.params.id;
    const body = req.body;
    const idParsed = idUserSchema.parse(id);
    const payload = updateUserSchema.parse(body);

    const users = await this.service.updateUsers(idParsed, payload);

    res.status(200).json({
      status: true,
      message: "Usuario atualizado com succeso",
      data: users,
      timestamp: await getDbNow(),
    });
  }

  async deleteUsers(req: Request, res: Response): Promise<void> {
    const id = req.params.id;
    const idParsed = idUserSchema.parse(id);

    await this.service.deleteUsers(idParsed);
    res.status(204).send();
  }
}

export default UsersController;
