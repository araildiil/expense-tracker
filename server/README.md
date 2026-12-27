# Expense Tracker

Expense Tracker is a web application for adding, viewing, editing and deleting personal expenses.

Team members:

- Arailym Amangeldi (leader)
- MEMBER 2
- MEMBER 3

## Install and run

Requires Node.js 22 or newer.

```bash
cd server
npm ci
npm run dev
```

Open http://localhost:3000. The server also serves the client.

`npm start` runs the server without watching files. The default port is 3000, and the `PORT` environment variable changes it.

## Endpoints

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | /api/expenses | none | 200 | 400, 500 |
| GET | /api/expenses/:id | none | 200 | 400, 404, 500 |
| POST | /api/expenses | title, amount, category, date | 201 | 400, 500 |
| PUT | /api/expenses/:id | title, amount, category, date | 200 | 400, 404, 500 |
| DELETE | /api/expenses/:id | none | 204 | 400, 404, 500 |

The list can be filtered by category: `/api/expenses?category=Food`.

Expense fields:

- `title` - non-empty string
- `amount` - number greater than 0
- `category` - non-empty string
- `date` - string in YYYY-MM-DD format

Errors are returned as `{ "message": "..." }`. Data is stored in memory and resets when the server restarts.

## Folder structure

- `client/` - HTML, CSS and JavaScript interface
- `server/src/` - application setup and server start
- `server/src/routes/` - connects URLs to controllers
- `server/src/controllers/` - handles requests and sends responses
- `server/src/models/` - expense array and functions that work with it
- `server/src/middleware/` - logger, validation and error handling

## Example request

```bash
curl -X POST http://localhost:3000/api/expenses -H "Content-Type: application/json" -d '{"title":"Coffee","amount":1200,"category":"Food","date":"2026-12-27"}'
```

Response, status 201:

```json
{"id":5,"title":"Coffee","amount":1200,"category":"Food","date":"2026-12-27"}
```
