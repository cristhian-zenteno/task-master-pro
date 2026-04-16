#!/usr/bin/env node
const { execSync } = require("node:child_process");
const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET || "change-me-in-real-env";

try {
  console.log("Building and starting Docker services...");
  execSync("docker compose up --build -d", { stdio: "inherit" });

  const token = jwt.sign({ sub: "demo-user", role: "member" }, jwtSecret, {
    expiresIn: "12h",
  });

  console.log("\nDemo is ready:");
  console.log("API: http://localhost:3000");
  console.log("Health: http://localhost:3000/health");
  console.log("\nUse this bearer token for /tasks endpoints:");
  console.log(token);
  console.log("\nStop demo with: docker compose down");
} catch (error) {
  console.error("\nFailed to start Docker demo.");
  process.exit(1);
}
