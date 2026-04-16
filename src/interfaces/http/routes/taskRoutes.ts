import { Router } from "express";
import { PrismaTaskRepository } from "../../../infrastructure/repositories/PrismaTaskRepository";
import {
  CreateTaskUseCase,
  DeleteTaskUseCase,
  GetTaskByIdUseCase,
  ListTasksUseCase,
  UpdateTaskUseCase,
} from "../../../application/use-cases/tasks";
import { TaskController } from "../controllers/taskController";
import { authMiddleware } from "../middleware/authMiddleware";

const repository = new PrismaTaskRepository();
const controller = new TaskController(
  new CreateTaskUseCase(repository),
  new ListTasksUseCase(repository),
  new GetTaskByIdUseCase(repository),
  new UpdateTaskUseCase(repository),
  new DeleteTaskUseCase(repository),
);

export const taskRoutes = Router();

taskRoutes.use(authMiddleware);
taskRoutes.post("/", controller.create);
taskRoutes.get("/", controller.list);
taskRoutes.get("/:id", controller.getById);
taskRoutes.patch("/:id", controller.update);
taskRoutes.delete("/:id", controller.delete);
