// Experiment 7: Create studentDB database and students collection in MongoDB
// Run using: mongosh < setup.mongosh.js

use studentDB;

const collections = db.getCollectionNames();
if (!collections.includes('students')) {
    db.createCollection('students');
    print('Created collection: students in studentDB');
} else {
    print('Collection "students" already exists in studentDB');
}

print('Databases:', db.getMongo().getDBNames().join(', '));
print('Collections in studentDB:', db.getCollectionNames().join(', '));
print('Total documents in students:', db.students.countDocuments());
