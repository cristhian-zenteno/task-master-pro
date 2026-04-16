# Task Master Pro Backend MVP

Node.js + TypeScript microservice for task management, designed with Clean Architecture and Prisma/SQLite.

## Architecture

- `src/domain`: entities and repository contracts.
- `src/application`: use cases and DTO validation.
- `src/infrastructure`: Prisma client and repository implementation.
- `src/interfaces`: HTTP routes/controllers/middleware.
- `src/shared`: environment config, logger, shared errors.

## Prerequisites

- Node.js 22+
- npm 10+

## Setup

1. Copy environment file:
   - `copy .env.example .env` (Windows PowerShell)
2. Install dependencies:
   - `npm install`
3. Generate Prisma client:
   - `npm run prisma:generate`
4. Create and migrate SQLite database:
   - `npm run prisma:migrate -- --name init`

## Run

- Development: `npm run dev`
- Build: `npm run build`
- Start compiled app: `npm start`

## Docker

### Quick start

1. Run: `npm run demo:docker`
2. Copy the bearer token shown in terminal.
3. Open `http://localhost:3000/health` to confirm the API is running.
4. Use the token in Postman: `Authorization: Bearer {{token}}`

### Useful commands

- Start manually: `docker compose up --build`
- Stop: `docker compose down`
- Rebuild from scratch: `docker compose build --no-cache api`

### If Docker fails on Windows

- If you see `docker_engine` pipe errors, start Docker Desktop and run terminal as Administrator.
- If you see `npm ci` auth errors, ensure project uses public npm only and rebuild:
  - `Remove-Item -Force package-lock.json`
  - `Remove-Item -Recurse -Force node_modules`
  - `npm install`
  - `docker compose build --no-cache api`

## Auth (MVP baseline)

All `/tasks` endpoints require `Authorization: Bearer <token>`.

For local development, start the app and use the sample token printed in logs.

## API Endpoints

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`

Filtering by status:

- `GET /tasks?status=pending`
- `GET /tasks?status=completed`

## Error format

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Invalid input",
  "details": {},
  "requestId": "..."
}
```

## Postman testing guide

1. Start the API with `npm run dev`.
2. Copy the sample bearer token printed in server logs.
3. In Postman, create an environment:
   - `baseUrl` = `http://localhost:3000`
   - `token` = your bearer token value
4. For task endpoints, add header:
   - `Authorization: Bearer {{token}}`
   - `Content-Type: application/json`

Suggested request sequence:

1. Health check
   - `GET {{baseUrl}}/health`
2. Create task
   - `POST {{baseUrl}}/tasks`
   - Body (raw JSON):
```json
{
  "title": "Prepare MVP demo",
  "description": "Create first task from Postman"
}
```
3. List all tasks
   - `GET {{baseUrl}}/tasks`
4. Filter by status
   - `GET {{baseUrl}}/tasks?status=pending`
5. Update task status
   - `PATCH {{baseUrl}}/tasks/{{taskId}}`
   - Body:
```json
{
  "status": "completed"
}
```
6. Get task by id
   - `GET {{baseUrl}}/tasks/{{taskId}}`
7. Delete task
   - `DELETE {{baseUrl}}/tasks/{{taskId}}`

Tip: after the create request, copy `id` from response and save it as a Postman variable `taskId`.

## Testing

- Run tests: `npm test`
- Watch tests: `npm run test:watch`
- Type check: `npm run typecheck`


## Prompts used
```text
Motivation: You are a freelance developer. You need to launch an MVP for a corporate task management tool.
Goal: You must build a strong backend using Node.js
task: Generate rules for this project, use Clean Architecture, strong typing, and professional documentation standards. All included into a .cursorrules file following best practices. Ask questions if needed.
Context: the app should have a data model in SQLite using an ORM (Prisma) for a task app with fields: id, title, description, status (pending/completed), and creation date.
should include the API endpoints to manage tasks. Include data validation and global error handling. Also, have a function to filter tasks by status.
For testing should use Jest.

Important: use information of the context described to include the best practices of each technology and approach into the .cursorrules file
```