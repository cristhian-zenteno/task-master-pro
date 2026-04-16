import { Request, Response } from "express";
import {
  CreateTaskUseCase,
  DeleteTaskUseCase,
  GetTaskByIdUseCase,
  ListTasksUseCase,
  UpdateTaskUseCase,
} from "../../../application/use-cases/tasks";
import {
  createTaskSchema,
  listTasksQuerySchema,
  updateTaskSchema,
} from "../../../application/dto/taskSchemas";
import { ValidationError } from "../../../shared/errors/AppError";

export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly getTaskByIdUseCase: GetTaskByIdUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  private getTaskId(req: Request): string {
    const rawId = req.params.id;
    if (typeof rawId !== "string" || rawId.trim().length === 0) {
      throw new ValidationError("Task id is required");
    }
    return rawId;
  }

  create = async (req: Request, res: Response) => {
    const input = createTaskSchema.parse(req.body);
    const task = await this.createTaskUseCase.execute(input);
    return res.status(201).json(task);
  };

  list = async (req: Request, res: Response) => {
    const query = listTasksQuerySchema.parse(req.query);
    const tasks = await this.listTasksUseCase.execute(query.status);
    return res.status(200).json(tasks);
  };

  getById = async (req: Request, res: Response) => {
    const taskId = this.getTaskId(req);
    const task = await this.getTaskByIdUseCase.execute(taskId);
    return res.status(200).json(task);
  };

  update = async (req: Request, res: Response) => {
    const taskId = this.getTaskId(req);
    const input = updateTaskSchema.parse(req.body);
    const task = await this.updateTaskUseCase.execute(taskId, input);
    return res.status(200).json(task);
  };

  delete = async (req: Request, res: Response) => {
    const taskId = this.getTaskId(req);
    await this.deleteTaskUseCase.execute(taskId);
    return res.status(204).send();
  };
}
