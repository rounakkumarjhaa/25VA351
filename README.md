# 25VA351 — Full Stack Development Workshop-I

Course repository for **FSD Workshop-I (`25VA351`)** — B.Tech, Semester III.

## Experiments (1–10)

| Exp. No. | Title | Folder / File |
| --- | --- | --- |
| 1 | Custom EventEmitter (`greet` / `exit`), DOM-like events, Event Loop (`setTimeout`, `setImmediate`, `process.nextTick`) | [`EXPERIMENTS/EXPERIMENT-1.js`](./EXPERIMENTS/EXPERIMENT-1.js) |
| 2 | File CRUD operations using `fs` module (Sync, Async, Promises) | [`EXPERIMENTS/EXPERIMENT - 2 (FS MODULES)`](./EXPERIMENTS/EXPERIMENT%20-%202%20(FS%20MODULES)) |
| 3 | Basic HTTP server using `http.createServer()` with headers and status code | [`EXPERIMENTS/EXPERIMENT-3.js`](./EXPERIMENTS/EXPERIMENT-3.js) |
| 4 | Basic GraphQL API using `express-graphql` | [`EXPERIMENTS/EXPERIMENT - 4`](./EXPERIMENTS/EXPERIMENT%20-%204) |
| 5 | HTTP routes handling `GET`, `POST`, `PUT`, `DELETE` in Node.js | [`EXPERIMENTS/EXPERIMENT-5.js`](./EXPERIMENTS/EXPERIMENT-5.js) |
| 6 | Express.js server serving separate HTML files (`/`, `/about`, `/contact`) using `fs` | [`EXPERIMENTS/EXPERIMENT - 6 (EXPRESS)`](./EXPERIMENTS/EXPERIMENT%20-%206%20(EXPRESS)) |
| 7 | MongoDB setup — create `studentDB` database and `students` collection | [`EXPERIMENTS/EXPERIMENT - 7 (MONGODB SETUP)`](./EXPERIMENTS/EXPERIMENT%20-%207%20(MONGODB%20SETUP)) |
| 8 | MongoDB CRUD on `studentDB.students` (Insert 5, Find age > 20, Update with `$set`, Delete 1) | [`EXPERIMENTS/EXPERIMENT - 8 (MONGODB CRUD)`](./EXPERIMENTS/EXPERIMENT%20-%208%20(MONGODB%20CRUD)) |
| 9 | REST API using Express & MongoDB (`POST`, `GET`, `PUT /:id`, `DELETE /:id` on `/students`) | [`EXPERIMENTS/EXPERIMENT - 9 (REST API)`](./EXPERIMENTS/EXPERIMENT%20-%209%20(REST%20API)) |
| 10 | Clean MongoDB + Express MVC project pushed to GitHub (`README.md`, `.gitignore`, clean structure) | [`EXPERIMENTS/EXPERIMENT - 10 (GITHUB PROJECT)`](./EXPERIMENTS/EXPERIMENT%20-%2010%20(GITHUB%20PROJECT)) |

## Repository Structure
```text
25VA351/
├── Assignments/
├── Class Activities/
├── EXPERIMENTS/
│   ├── EXPERIMENT-1.js
│   ├── EXPERIMENT - 2 (FS MODULES)/
│   ├── EXPERIMENT-3.js
│   ├── EXPERIMENT - 4/
│   ├── EXPERIMENT-5.js
│   ├── EXPERIMENT - 6 (EXPRESS)/
│   ├── EXPERIMENT - 7 (MONGODB SETUP)/
│   ├── EXPERIMENT - 8 (MONGODB CRUD)/
│   ├── EXPERIMENT - 9 (REST API)/
│   └── EXPERIMENT - 10 (GITHUB PROJECT)/
├── Practical/
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local `mongod` on `127.0.0.1:27017` or MongoDB Atlas via `MONGO_URI`)
- **mongosh** (for running `.mongosh.js` scripts in Experiments 7 & 8)

## Quick Start (Express + MongoDB REST API)
```bash
cd "EXPERIMENTS/EXPERIMENT - 10 (GITHUB PROJECT)"
npm install
npm start
```
Server runs at `http://localhost:3000`.
