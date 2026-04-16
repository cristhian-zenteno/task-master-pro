import { TaskStatus } from "../../domain/entities/Task";
import {
  CreateTaskInput,
  TaskRepository,
  UpdateTaskInput,
} from "../../domain/repositories/TaskRepository";
import { NotFoundError } from "../../shared/errors/AppError";

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  execute(input: CreateTaskInput) {
    return this.taskRepository.create(input);
  }
}

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  execute(status?: TaskStatus) {
    return this.taskRepository.findAll(status);
  }
}

export class GetTaskByIdUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string) {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError("Task not found");
    }
    return task;
  }
}

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string, input: UpdateTaskInput) {
    const task = await this.taskRepository.update(id, input);
    if (!task) {
      throw new NotFoundError("Task not found");
    }
    return task;
  }
}

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string) {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError("Task not found");
    }
    await this.taskRepository.delete(id);
  }
}
