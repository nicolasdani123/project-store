import { Router } from "express";
import UsersRepository from "../../module/users/repository/users.repository";
import UserService from "../../module/users/service/users.service";
import UsersController from "../../module/users/controller/users.controller";
import asyncHandler from "../middleware/asyncHandler";

const router = Router();
const repository = new UsersRepository();
const service = new UserService(repository);
const controller = new UsersController(service);

router.get("/users", asyncHandler(controller.findAllUsers.bind(controller)));
router.get("/users/:id", asyncHandler(controller.findById.bind(controller)));
router.post("/users", asyncHandler(controller.createUsers.bind(controller)));
router.put("/users/:id", asyncHandler(controller.updateUsers.bind(controller)));
router.delete("/users/:id",asyncHandler(controller.deleteUsers.bind(controller)))
export default router;
