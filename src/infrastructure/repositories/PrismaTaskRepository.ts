import { Prisma, TaskStatus } from "@prisma/client";
import { Task } from "../../domain/entities/Task";
import {
  CreateTaskInput,
  TaskRepository,
  UpdateTaskInput,
} from "../../domain/repositories/TaskRepository";
import { prisma } from "../database/prismaClient";

const mapStatus = (status: TaskStatus): "pending" | "completed" => status;

const toDomain = (task: Prisma.TaskGetPayload<object>): Task => ({
  id: task.id,
  title: task.title,
  description: task.description,
  status: mapStatus(task.status),
  createdAt: task.createdAt,
});

export class PrismaTaskRepository implements TaskRepository {
  async create(input: CreateTaskInput) {
    const task = await prisma.task.create({
      data: {
        title: input.title,
        description: input.description ?? null,
      },
    });
    return toDomain(task);
  }

  async findAll(status?: "pending" | "completed") {
    const tasks = await prisma.task.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return tasks.map(toDomain);
  }

  async findById(id: string) {
    const task = await prisma.task.findUnique({ where: { id } });
    return task ? toDomain(task) : null;
  }

  async update(id: string, input: UpdateTaskInput) {
    try {
      const task = await prisma.task.update({
        where: { id },
        data: {
          title: input.title,
          description: input.description,
          status: input.status,
        },
      });
      return toDomain(task);
    } catch {
      return null;
    }
  }

  async delete(id: string) {
    await prisma.task.delete({ where: { id } });
  }
}
