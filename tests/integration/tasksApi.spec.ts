import jwt from "jsonwebtoken";
import request from "supertest";
import { execSync } from "node:child_process";

process.env.NODE_ENV = "test";
process.env.DATABASE_URL = "file:./test.db";
process.env.JWT_SECRET = "test-secret-12345";
process.env.PORT = "3000";

import { createApp } from "../../src/app";
import { prisma } from "../../src/infrastructure/database/prismaClient";

const app = createApp();
const token = jwt.sign({ sub: "test-user", role: "member" }, process.env.JWT_SECRET!, {
  expiresIn: "1h",
});

describe("Tasks API", () => {
  beforeAll(async () => {
    execSync("npx prisma db push --skip-generate", {
      env: {
        ...process.env,
        DATABASE_URL: "file:./test.db",
      },
      stdio: "ignore",
    });
    await prisma.task.deleteMany();
  });

  afterEach(async () => {
    await prisma.task.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("requires authentication", async () => {
    await request(app).get("/tasks").expect(401);
  });

  it("creates, lists, filters, updates and deletes tasks", async () => {
    const created = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Test task", description: "Desc" })
      .expect(201);

    expect(created.body.title).toBe("Test task");
    expect(created.body.status).toBe("pending");

    await request(app)
      .patch(`/tasks/${created.body.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "completed" })
      .expect(200);

    const filtered = await request(app)
      .get("/tasks?status=completed")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].status).toBe("completed");

    await request(app)
      .delete(`/tasks/${created.body.id}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(204);
  });
});
