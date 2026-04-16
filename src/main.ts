import jwt from "jsonwebtoken";
import { createApp } from "./app";
import { prisma } from "./infrastructure/database/prismaClient";
import { env } from "./shared/config/env";
import { logger } from "./shared/logger/logger";

const app = createApp();

app.listen(env.PORT, () => {
  const devToken = jwt.sign({ sub: "dev-user", role: "member" }, env.JWT_SECRET, {
    expiresIn: "12h",
  });
  logger.info(
    {
      port: env.PORT,
      sampleBearerToken: devToken,
    },
    "Task Master Pro API is running",
  );
});

const shutdown = async () => {
  await prisma.$disconnect();
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
