const mongoose = require('mongoose');

// String _id keeps full compatibility with existing studentDB.students records
const studentSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: () => new mongoose.Types.ObjectId().toString()
        },
        name: {
            type: String,
            required: [true, 'Student name is required'],
            trim: true
        },
        age: {
            type: Number,
            required: [true, 'Student age is required'],
            min: [1, 'Age must be positive']
        },
        course: {
            type: String,
            required: [true, 'Course is required'],
            trim: true
        }
    },
    { versionKey: false }
);

module.exports = mongoose.model('Student', studentSchema, 'students');
