// Experiment 8: MongoDB CRUD Operations on studentDB.students
// Run using: mongosh < crud.mongosh.js

use studentDB;

// 1. Insert 5 student records
const insertResult = db.students.insertMany([
    { name: 'Aarav', age: 19, course: 'BTech CSE' },
    { name: 'Priya', age: 21, course: 'BTech IT' },
    { name: 'Kabir', age: 22, course: 'BCA' },
    { name: 'Sneha', age: 20, course: 'BSc CS' },
    { name: 'Vikram', age: 23, course: 'MCA' }
]);
print('1. Inserted 5 students:', JSON.stringify(insertResult.insertedIds));

// 2. Find all students older than 20
print('\n2. Students older than 20:');
const olderStudents = db.students.find({ age: { $gt: 20 } }).toArray();
printjson(olderStudents);

// 3. Update a student's age using $set
const updateResult = db.students.updateOne(
    { name: 'Aarav' },
    { $set: { age: 21 } }
);
print('\n3. Update result (Aarav age -> 21):', JSON.stringify(updateResult));
printjson(db.students.findOne({ name: 'Aarav' }));

// 4. Delete one student
const deleteResult = db.students.deleteOne({ name: 'Kabir' });
print('\n4. Delete result (Kabir):', JSON.stringify(deleteResult));

print('\nTotal documents in studentDB.students:', db.students.countDocuments());
