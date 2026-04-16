import { ListTasksUseCase } from "../../src/application/use-cases/tasks";
import { Task } from "../../src/domain/entities/Task";
import { TaskRepository } from "../../src/domain/repositories/TaskRepository";

class InMemoryTaskRepository implements TaskRepository {
  constructor(private readonly tasks: Task[]) {}

  async create(): Promise<Task> {
    throw new Error("Not implemented for this test");
  }
  async findAll(status?: "pending" | "completed"): Promise<Task[]> {
    if (!status) return this.tasks;
    return this.tasks.filter((task) => task.status === status);
  }
  async findById(): Promise<Task | null> {
    throw new Error("Not implemented for this test");
  }
  async update(): Promise<Task | null> {
    throw new Error("Not implemented for this test");
  }
  async delete(): Promise<void> {
    throw new Error("Not implemented for this test");
  }
}

describe("ListTasksUseCase", () => {
  it("filters tasks by status", async () => {
    const repository = new InMemoryTaskRepository([
      {
        id: "1",
        title: "Task 1",
        description: null,
        status: "pending",
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Task 2",
        description: null,
        status: "completed",
        createdAt: new Date(),
      },
    ]);

    const useCase = new ListTasksUseCase(repository);
    const result = await useCase.execute("pending");

    expect(result).toHaveLength(1);
    expect(result[0]?.status).toBe("pending");
  });
});
