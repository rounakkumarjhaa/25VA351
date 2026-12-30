# Experiment 10 — MongoDB + Express Project on GitHub

## Objective
Push a clean MongoDB + Express.js project to GitHub with:
- Proper `README.md`
- Proper `.gitignore` (excluding `node_modules/`, `.env`, logs, `.DS_Store`)
- Clean MVC folder structure

## Repository
https://github.com/rounakkumarjhaa/25VA351

## Folder Structure
```text
EXPERIMENT - 10 (GITHUB PROJECT)/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup & Run Locally
1. Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/studentDB`) or set `MONGO_URI` in your environment.
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health check and endpoint list |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students |
| `GET` | `/students/:id` | Retrieve a student by ID |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## Git Workflow Used to Push
```bash
git status
git add .
git commit -m "Complete Experiments 1-10 for 25VA351"
git push origin main
```
