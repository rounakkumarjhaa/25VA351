# 25VA351 — Full Stack Development Workshop-I

Course repository for **FSD Workshop-I (`25VA351`)** — B.Tech, Semester III.

## Experiments (01–10)

| Exp. No. | Title | Folder |
| --- | --- | --- |
| 01 | Custom EventEmitter (`greet` / `exit`), DOM-like events, Event Loop (`setTimeout`, `setImmediate`, `process.nextTick`) | [`EXPERIMENTS/EXPERIMENT-01 (EVENTS)`](./EXPERIMENTS/EXPERIMENT-01%20(EVENTS)) |
| 02 | File CRUD operations using `fs` module (Sync, Async, Promises) | [`EXPERIMENTS/EXPERIMENT-02 (FS MODULES)`](./EXPERIMENTS/EXPERIMENT-02%20(FS%20MODULES)) |
| 03 | Basic HTTP server using `http.createServer()` with headers and status code | [`EXPERIMENTS/EXPERIMENT-03 (HTTP SERVER)`](./EXPERIMENTS/EXPERIMENT-03%20(HTTP%20SERVER)) |
| 04 | Basic GraphQL API using `express-graphql` | [`EXPERIMENTS/EXPERIMENT-04 (GRAPHQL)`](./EXPERIMENTS/EXPERIMENT-04%20(GRAPHQL)) |
| 05 | HTTP routes handling `GET`, `POST`, `PUT`, `DELETE` in Node.js | [`EXPERIMENTS/EXPERIMENT-05 (HTTP ROUTES)`](./EXPERIMENTS/EXPERIMENT-05%20(HTTP%20ROUTES)) |
| 06 | Express.js server serving separate HTML files (`/`, `/about`, `/contact`) using `fs` | [`EXPERIMENTS/EXPERIMENT-06 (EXPRESS)`](./EXPERIMENTS/EXPERIMENT-06%20(EXPRESS)) |
| 07 | MongoDB setup — create `studentDB` database and `students` collection | [`EXPERIMENTS/EXPERIMENT-07 (MONGODB SETUP)`](./EXPERIMENTS/EXPERIMENT-07%20(MONGODB%20SETUP)) |
| 08 | MongoDB CRUD on `studentDB.students` (Insert 5, Find age > 20, Update with `$set`, Delete 1) | [`EXPERIMENTS/EXPERIMENT-08 (MONGODB CRUD)`](./EXPERIMENTS/EXPERIMENT-08%20(MONGODB%20CRUD)) |
| 09 | REST API using Express & MongoDB (`POST`, `GET`, `PUT /:id`, `DELETE /:id` on `/students`) | [`EXPERIMENTS/EXPERIMENT-09 (REST API)`](./EXPERIMENTS/EXPERIMENT-09%20(REST%20API)) |
| 10 | Clean MongoDB + Express MVC project pushed to GitHub (`README.md`, `.gitignore`, clean structure) | [`EXPERIMENTS/EXPERIMENT-10 (GITHUB PROJECT)`](./EXPERIMENTS/EXPERIMENT-10%20(GITHUB%20PROJECT)) |

## Repository Structure
```text
25VA351/
├── Assignments/
├── Class Activities/
├── EXPERIMENTS/
│   ├── EXPERIMENT-01 (EVENTS)/
│   ├── EXPERIMENT-02 (FS MODULES)/
│   ├── EXPERIMENT-03 (HTTP SERVER)/
│   ├── EXPERIMENT-04 (GRAPHQL)/
│   ├── EXPERIMENT-05 (HTTP ROUTES)/
│   ├── EXPERIMENT-06 (EXPRESS)/
│   ├── EXPERIMENT-07 (MONGODB SETUP)/
│   ├── EXPERIMENT-08 (MONGODB CRUD)/
│   ├── EXPERIMENT-09 (REST API)/
│   └── EXPERIMENT-10 (GITHUB PROJECT)/
├── Practical/
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local `mongod` on `127.0.0.1:27017` or MongoDB Atlas via `MONGO_URI`)
- **mongosh** (for running `.mongosh.js` scripts in Experiments 07 & 08)

## Quick Start (Express + MongoDB REST API)
```bash
cd "EXPERIMENTS/EXPERIMENT-10 (GITHUB PROJECT)"
npm install
npm start
```
Server runs at `http://localhost:3000`.
