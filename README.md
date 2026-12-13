# Library Management REST API

A simple REST API for managing library books using Node.js, Express.js, and MongoDB.

## Features

- Add new books.
- View all books.
- Search for books.
- View a single book.
- Update book information.
- Delete books.
- Validate required information.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

1. Download or clone this project.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install the required packages:

```bash
npm install
```

5. Create a `.env` file by copying `.env.example`.
6. Make sure MongoDB is running.
7. Start the server:

```bash
npm run dev
```

The server will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Replace book information |
| PATCH | `/api/books/:id` | Update book information |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/health` | Check server status |

## Testing

You can test the API using Postman.

Import the collection from:

`postman/Library_Management_API.postman_collection.json`

## Database

The project uses MongoDB to store book information.

Database name: `library_management`

Collection name: `books`

## Author

Muhammad Miya

**Project:** Library Management REST API