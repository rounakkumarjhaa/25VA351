# Experiment 9 — REST API using Express & MongoDB

## Objective
Create a REST API using Express.js and MongoDB (`studentDB.students`):
- `POST /students` — Add a new student
- `GET /students` — Retrieve all students
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student

## Folder Structure
```text
EXPERIMENT - 9 (REST API)/
├── config/
│   └── db.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── package.json
├── README.md
└── server.js
```

## Run Locally
```bash
npm install
npm start
```
Server runs at `http://localhost:3000` and connects to `mongodb://127.0.0.1:27017/studentDB`.

## Sample Requests (`curl` / Postman)

### 1. Create a student (`POST /students`)
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rounak","age":20,"course":"BTech CSE-DS"}'
```

### 2. Get all students (`GET /students`)
```bash
curl http://localhost:3000/students
```

### 3. Update a student (`PUT /students/:id`)
```bash
curl -X PUT http://localhost:3000/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'
```

### 4. Delete a student (`DELETE /students/:id`)
```bash
curl -X DELETE http://localhost:3000/students/<STUDENT_ID>
```
