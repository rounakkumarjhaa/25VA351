const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

async function setupDatabase() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB:', MONGO_URI);

        const db = mongoose.connection.db;
        const existingCollections = await db.listCollections().toArray();
        const names = existingCollections.map((c) => c.name);

        if (!names.includes('students')) {
            await db.createCollection('students');
            console.log('Created collection "students" in database "studentDB"');
        } else {
            console.log('Collection "students" already exists in database "studentDB"');
        }

        const collectionsAfter = await db.listCollections().toArray();
        const count = await db.collection('students').countDocuments();

        console.log('Database name:', db.databaseName);
        console.log('Collections:', collectionsAfter.map((c) => c.name));
        console.log('Existing documents in students:', count);
    } catch (err) {
        console.error('MongoDB setup error:', err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

setupDatabase();
