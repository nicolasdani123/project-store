import UsersRepository from "../repository/users.repository";
import {
  CreateUserInput,
  IdUserInput,
  ResponseUserInput,
  responseUserSchema,
  UpdateUserInput,
} from "../schema/users.schema";
import AppError from "../../../core/middleware/appError";
import { hashPassword } from "../../../core/helpers/password.helper";

class UserService {
  constructor(private readonly repository: UsersRepository) {}

  async findAllUsers(): Promise<ResponseUserInput[]> {
    const users = await this.repository.findAllUsers();
    return responseUserSchema.array().parse(users);
  }

  async findByIdUsers(id: IdUserInput): Promise<ResponseUserInput> {
    const users = await this.repository.findByIdUsers(id);
    if (!users) throw new AppError("Usuario não encontrado", 404);

    return responseUserSchema.parse(users);
  }

  async createUsers(data: CreateUserInput): Promise<ResponseUserInput> {
    const password_hash = await hashPassword(data.password);
    const userToSave = {
      ...data,
      password: password_hash,
    };
    const users = await this.repository.createUser(userToSave);
    return responseUserSchema.parse(users);
  }

  async updateUsers( id: IdUserInput, data: UpdateUserInput,):Promise<ResponseUserInput> {
    const dataToUpdate: any = {};

    if (data.name !== undefined) dataToUpdate.name = data.name;
    if (data.email !== undefined) dataToUpdate.email = data.email;
    if (data.password !== undefined) dataToUpdate.password = data.password;

    const password_hash = await hashPassword(dataToUpdate.password);
    const userToSave = {
      ...data,
      password: password_hash,
    };
    const users = await this.repository.updateUsers(id, userToSave);
    return responseUserSchema.parse(users);
  }

  async deleteUsers(id: IdUserInput): Promise<void> {
    this.deleteUsersById(id);
  }
  
  private async deleteUsersById(id: IdUserInput): Promise<void> {
    if (!id) throw new AppError("Id não encontrado", 400);

    await this.repository.deleteUsers(id);
  }
}
export default UserService;
