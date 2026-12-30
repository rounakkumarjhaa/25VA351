# Experiment 7 — MongoDB Installation & Setup

## Objective
Install MongoDB locally (or use MongoDB Atlas) and create a new database named `studentDB` with a collection named `students`.

## Installation (macOS via Homebrew)
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

Verify the server is running:
```bash
brew services list
mongosh --version
```

## Using `mongosh` (MongoDB Shell)
```js
use studentDB
db.createCollection("students")
show dbs
show collections
```

Or run the included shell script:
```bash
mongosh < setup.mongosh.js
```

## Using Node.js (Mongoose)
```bash
npm install
npm start
```
This runs `setup.js`, connects to `mongodb://127.0.0.1:27017/studentDB`, ensures the `students` collection exists, and prints the collections and document count.

> **Atlas tip:** Set `MONGO_URI` to your MongoDB Atlas connection string to run against Atlas instead of localhost.
