# Library Management REST API

A modular Node.js/Express REST API backed by MongoDB/Mongoose. This project manages a library's **book catalogue** (create, list, search/filter, retrieve, update, and delete books). It is a backend API, not a finished graphical library website.

## Requirements
- Node.js 20 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- MongoDB Compass (optional GUI for inspecting records)
- Postman (for API testing)

## Run locally
1. Install Node.js, MongoDB Community Server, MongoDB Compass, and Postman.
2. Extract this ZIP and open the project folder in VS Code.
3. In a terminal run `npm install`.
4. Copy `.env.example` to `.env`.
5. For local MongoDB, keep `MONGODB_URI=mongodb://127.0.0.1:27017/library_management`. For Atlas, replace it with your own connection string.
6. Run `npm run dev` (or `npm start`).
7. Visit `http://localhost:5000/api/health`. A successful response confirms the server is running.
8. Import `postman/Library_Management_API.postman_collection.json` into Postman and send the requests in order.

## Main endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/books` | Create a book |
| GET | `/api/books` | List books |
| GET | `/api/books/:id` | Get one book |
| PUT / PATCH | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/health` | Health check |

List query examples:
- `/api/books?available=true`
- `/api/books?available=false`
- `/api/books?category=Science`
- `/api/books?search=database`
- `/api/books?page=1&limit=10`

## Example create JSON
```json
{
  "title": "Introduction to Algorithms",
  "author": "Thomas H. Cormen",
  "isbn": "9780262046305",
  "category": "Computer Science",
  "description": "A reference text on algorithms.",
  "publishedYear": 2022,
  "totalCopies": 5,
  "availableCopies": 5
}
```

## Data model
Book fields: `_id` (MongoDB ObjectId), `title`, `author`, `isbn`, `category`, `description`, `publishedYear`, `totalCopies`, `availableCopies`, `createdAt`, and `updatedAt`. ISBN is unique. Mongoose timestamps generate the date fields.

## Notes
- Do not commit `.env` or database credentials to GitHub.
- This educational API does not yet implement member accounts, authentication/roles, circulation transactions, overdue fines, or audit logs. Add those before using it for a real public library.
- API validation returns HTTP 400; duplicate ISBN returns 409; missing books return 404; unexpected errors return a generic 500 response.
