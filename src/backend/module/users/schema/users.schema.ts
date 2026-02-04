import { Role } from "@prisma/client";
import z from "zod";

// Aceita ULID (26) ou outros formatos de ID — exige pelo menos 1 caractere
export const idUserSchema = z.string().min(1);
const nameUserSchema = z.string().min(1);
const emailUserSchema = z.string().email();
const passwordUserSchema = z.string().min(1);
const roleUserSchema = z.preprocess(
  (val) => (typeof val === "string" ? val.toUpperCase() : val),
  z.nativeEnum(Role),
);
const created_atUserSchema = z.preprocess(
  (val) => (val instanceof Date ? val : new Date(val as string)),
  z.date(),
);

export const createUserSchema = z.object({
  name: nameUserSchema,
  email: emailUserSchema,
  password: passwordUserSchema,
});

export const updateUserSchema = createUserSchema.partial();

export const responseUserSchema = z.object({
  id: idUserSchema,
  name: nameUserSchema,
  email: emailUserSchema,
  role: roleUserSchema,
  created_at: created_atUserSchema,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type ResponseUserInput = z.infer<typeof responseUserSchema>;
export type IdUserInput = z.infer<typeof idUserSchema>;
