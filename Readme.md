# Student Notes API

A simple backend-focused RESTful API to manage student notes with create, read, update, delete, and search functionality.

## Features

Create, read, update, delete notes

Filter notes by tag and search by text

JSON file storage (notes.json)

Proper HTTP status codes and input validation

## Installation

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd student-notes-api
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
npm run dev
```

4. **Server will run at: http://localhost:3000**

##  Endpoints
1. **Get welcome message**
```sql
GET /
```
```JSON
Response:

"Welcome to Student Notes API! Use /notes endpoint to manage notes."
```

2. **Create a note**
```bash
POST /notes
```
```JSON
Body (JSON):

{
  "title": "Math",
  "content": "Algebra notes",
  "tags": ["math","algebra"]
}
```


**Response (201 Created):**
```JSON
{
  "id": 1,
  "title": "Math",
  "content": "Algebra notes",
  "tags": ["math","algebra"],
  "createdAt": "...",
  "updatedAt": "..."
}
```

**Curl:**
```bash
curl -X POST http://localhost:3000/notes \
-H "Content-Type: application/json" \
-d '{"title":"Math","content":"Algebra notes","tags":["math","algebra"]}'
```
3. **Get all notes**
```bash
GET /notes
```

Optional query parameters:

tag → filter by tag

search → search in title or content

**Curl:**
```bash
curl http://localhost:3000/notes
curl http://localhost:3000/notes?tag=math
curl http://localhost:3000/notes?search=Algebra
```

4. **Get a note by ID**
```bash
GET /notes/:id
```

**Curl:**
```bash
curl http://localhost:3000/notes/1
```

5. **Update a note**
```bash
PUT /notes/:id
```
```JSON
Body (JSON):

{
  "content": "Updated algebra notes"
}
```

**Curl:**
```bash
curl -X PUT http://localhost:3000/notes/1 \
-H "Content-Type: application/json" \
-d '{"content":"Updated algebra notes"}'
```

6. **Delete a note**
```bash
DELETE /notes/:id
```

**Curl:**
```bash
curl -X DELETE http://localhost:3000/notes/1
```
## Notes

All data is stored in notes.json

Proper HTTP status codes are returned:

201 Created → note created

400 Bad Request → invalid input

404 Not Found → note not found