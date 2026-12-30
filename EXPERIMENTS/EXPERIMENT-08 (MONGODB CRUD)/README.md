# Experiment 8 — MongoDB CRUD Operations

## Objective
Perform the following operations on the `studentDB.students` collection:
1. Insert 5 student records
2. Find all students older than 20
3. Update a student's age using `$set`
4. Delete one student

## Run via `mongosh`
```bash
mongosh < crud.mongosh.js
```

## Run via Node.js (Mongoose)
```bash
npm install
npm start
```
(Pass `-- --cleanup` if you want to remove the inserted sample records after testing.)

## Key Queries Used
- **Insert 5:** `db.students.insertMany([...])`
- **Find age > 20:** `db.students.find({ age: { $gt: 20 } })`
- **Update with `$set`:** `db.students.updateOne({ name: "Aarav" }, { $set: { age: 21 } })`
- **Delete 1:** `db.students.deleteOne({ name: "Kabir" })`
