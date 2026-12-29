# MT2 Practical — Experiment 6 (FSD Workshop-I / 25VA351)

Simple **Express.js** server that serves separate HTML files (`/`, `/about`, `/contact`) using the **`fs` module**, connected to **MongoDB** (`studentDB`) via **Mongoose**.

## Files
- `server.js` — Express server, `fs.readFile()` HTML routes, MongoDB connection, and CRUD API
- `home.html` — Home page (`/`) with navigation links
- `about.html` — About page (`/about`)
- `contact.html` — Contact page (`/contact`) with form that saves to MongoDB
- `package.json` — Dependencies (`express`, `mongoose`) and `npm start` script
- `.vscode/launch.json` — Press **F5** in VS Code to run the server

## Run Locally
```bash
npm install
node server.js
```
Server runs at `http://localhost:3000` and connects to `mongodb://localhost:27017/studentDB`.

## Routes & MongoDB Collections
| Route | Method | Description |
| --- | --- | --- |
| `/` | `GET` | Serves `home.html` and logs visit to `studentDB.visits` |
| `/about` | `GET` | Serves `about.html` and logs visit to `studentDB.visits` |
| `/contact` | `GET` / `POST` | Serves `contact.html` / saves message to `studentDB.contacts` |
| `/students` | `GET` / `POST` / `PUT /:id` / `DELETE /:id` | CRUD API on `studentDB.students` |
| `/visits` | `GET` | View visit logs from `studentDB.visits` |
| `/contacts` | `GET` | View submitted messages from `studentDB.contacts` |
