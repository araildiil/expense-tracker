# Expense Tracker

Expense Tracker is a web application for adding, viewing, editing and deleting personal expenses.

Team members:

- Arailym Amangeldi (leader)
- Zhibek Kypshak
- Mansur Saginbek

## Install and run

Requires Node.js 22 or newer and PostgreSQL 16 or newer. Run all commands from the `server` folder.

1. Install the packages:

```bash
cd server
npm ci
```

2. Create the database, its tables and sample data:

```bash
psql -U postgres -c "CREATE DATABASE expense_tracker;"
psql -U postgres -d expense_tracker -f db/schema.sql
psql -U postgres -d expense_tracker -f db/seed.sql
```

`schema.sql` drops and recreates the tables, and `seed.sql` replaces all rows, so running them again resets the data.

3. Copy `.env.example` to `.env` and put your PostgreSQL user and password into `DATABASE_URL`:

```bash
cp .env.example .env
```

| Variable     | Meaning                      |
| ------------ | ---------------------------- |
| PORT         | server port, 3000 by default |
| DATABASE_URL | PostgreSQL connection string |

4. Start the server:

```bash
npm run dev
```

Open http://localhost:3000. The server also serves the client.

`npm start` runs the server without watching files.

## Database

```mermaid
erDiagram
    categories ||--o{ expenses : has
    payment_methods ||--o{ expenses : "used in"

    categories {
        int id PK
        varchar name UK "NOT NULL"
    }
    payment_methods {
        int id PK
        varchar name UK "NOT NULL"
    }
    expenses {
        int id PK
        varchar title "NOT NULL"
        numeric amount "NOT NULL, CHECK amount > 0"
        date date "NOT NULL"
        int category_id FK "NOT NULL"
        int payment_method_id FK "NOT NULL"
    }
```

## Endpoints

| Method | Path                 | Request body                  | Success | Errors        |
| ------ | -------------------- | ----------------------------- | ------- | ------------- |
| GET    | /api/expenses        | none                          | 200     | 400, 500      |
| GET    | /api/expenses/:id    | none                          | 200     | 400, 404, 500 |
| POST   | /api/expenses        | title, amount, category, date | 201     | 400, 500      |
| PUT    | /api/expenses/:id    | title, amount, category, date | 200     | 400, 404, 500 |
| DELETE | /api/expenses/:id    | none                          | 204     | 400, 404, 500 |
| GET    | /api/payment-methods | none                          | 200     | 500           |

The list can be filtered by category: `/api/expenses?category=Food`.

Expense fields:

- `title` - non-empty string
- `amount` - number greater than 0
- `category` - non-empty string
- `date` - string in YYYY-MM-DD format

Errors are returned as `{ "message": "..." }`.

## Folder structure

- `client/` - HTML, CSS and JavaScript interface
- `server/db/` - table definitions and sample data
- `server/src/` - application setup, server start and database connection
- `server/src/routes/` - connects URLs to controllers
- `server/src/controllers/` - handles requests and sends responses
- `server/src/models/` - functions that work with the data
- `server/src/middleware/` - logger, validation and error handling

## Example request

```bash
curl -X POST http://localhost:3000/api/expenses -H "Content-Type: application/json" -d '{"title":"Coffee","amount":1200,"category":"Food","date":"2026-12-27"}'
```

Response, status 201:

```json
{
  "id": 5,
  "title": "Coffee",
  "amount": 1200,
  "category": "Food",
  "date": "2026-12-27"
}
```
