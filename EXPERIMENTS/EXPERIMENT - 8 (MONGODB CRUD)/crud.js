const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

// Matches studentDB.students schema (String _id compatible with existing records)
const studentSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: () => new mongoose.Types.ObjectId().toString()
        },
        name: { type: String, required: true },
        age: { type: Number, required: true },
        course: { type: String, required: true }
    },
    { versionKey: false }
);

const Student = mongoose.model('Student', studentSchema, 'students');

const sampleStudents = [
    { name: 'Aarav Exp8', age: 19, course: 'BTech CSE' },
    { name: 'Priya Exp8', age: 21, course: 'BTech IT' },
    { name: 'Kabir Exp8', age: 22, course: 'BCA' },
    { name: 'Sneha Exp8', age: 20, course: 'BSc CS' },
    { name: 'Vikram Exp8', age: 23, course: 'MCA' }
];

async function runCrud() {
    const cleanup = process.argv.includes('--cleanup');

    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to studentDB');

        // 1. Insert 5 student records
        const inserted = await Student.insertMany(sampleStudents);
        console.log(`\n1. Inserted ${inserted.length} student records:`);
        console.log(inserted.map((s) => `${s.name} (age ${s.age}, ${s.course})`));

        // 2. Find all students older than 20
        const olderThan20 = await Student.find({ age: { $gt: 20 } }).select('name age course');
        console.log(`\n2. Students older than 20 (${olderThan20.length} found):`);
        console.log(olderThan20);

        // 3. Update a student's age using $set
        const updateRes = await Student.updateOne(
            { _id: inserted[0]._id },
            { $set: { age: 21 } }
        );
        const updatedStudent = await Student.findById(inserted[0]._id);
        console.log('\n3. Updated Aarav Exp8 age using $set:');
        console.log({ matchedCount: updateRes.matchedCount, modifiedCount: updateRes.modifiedCount, updatedStudent });

        // 4. Delete one student
        const deleteRes = await Student.deleteOne({ _id: inserted[2]._id });
        console.log('\n4. Deleted Kabir Exp8:');
        console.log({ deletedCount: deleteRes.deletedCount });

        if (cleanup) {
            const remainingIds = inserted.map((s) => s._id);
            await Student.deleteMany({ _id: { $in: remainingIds } });
            console.log('\n[cleanup] Removed temporary Exp 8 test records.');
        }

        const total = await Student.countDocuments();
        console.log(`\nTotal documents in studentDB.students: ${total}`);
    } catch (err) {
        console.error('CRUD error:', err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

runCrud();
