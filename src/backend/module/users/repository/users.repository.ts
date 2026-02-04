import prisma from "../../../core/config/prismaConfig";
import {
  CreateUserInput,
  IdUserInput,
  ResponseUserInput,
  UpdateUserInput,
} from "../schema/users.schema";

class UsersRepository {
  async findAllUsers(): Promise<ResponseUserInput[]> {
    return prisma.users.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
      orderBy: {
        created_at: "desc",
      },
    });
  }
  async findByIdUsers(id: IdUserInput): Promise<ResponseUserInput | null> {
    return prisma.users.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });
  }

  async createUser(data: CreateUserInput): Promise<ResponseUserInput> {
    const { name, email, password } = data;

    return await prisma.users.create({
      data: {
        name,
        email,
        password_hash: password,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });
  }

  async updateUsers( id: IdUserInput,data: UpdateUserInput,): Promise<ResponseUserInput> {
    return await prisma.users.update({
      where: { id },
      data: data,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        created_at: true,
      },
    });
  }

  async deleteUsers(id: IdUserInput): Promise<void> {
    await prisma.users.delete({
      where: { id },
    });
  }
}

export default UsersRepository;
