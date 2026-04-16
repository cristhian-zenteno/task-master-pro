import { Task, TaskStatus } from "../entities/Task";

export interface CreateTaskInput {
  title: string;
  description?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export interface TaskRepository {
  create(input: CreateTaskInput): Promise<Task>;
  findAll(status?: TaskStatus): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  update(id: string, input: UpdateTaskInput): Promise<Task | null>;
  delete(id: string): Promise<void>;
}
