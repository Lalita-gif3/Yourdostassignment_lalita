# To-Do CRUD API

A simple RESTful API for managing to-do items built with Node.js and Express.

## Features

- ✅ CRUD operations for to-do items
- ✅ JSON file storage (no database required)
- ✅ Input validation
- ✅ CORS enabled
- ✅ Security headers with Helmet
- ✅ Proper HTTP status codes
- ✅ Error handling
- ✅ Completed status field

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get single todo |
| POST | `/todos` | Create new todo |
| PUT | `/todos/:id` | Update todo |
| DELETE | `/todos/:id` | Delete todo |
| GET | `/` | Health check |

## Request/Response Examples

### Create a Todo
```bash
POST /todos
Content-Type: application/json

{
  "title": "Learn Node.js",
  "description": "Study Express framework",
  "completed": false
}