const Student = require('../models/Student');

// Create a new student
async function createStudent(req, res) {
    try {
        const { name, age, course } = req.body;
        const student = await Student.create({ name, age, course });
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Get all students
async function getStudents(req, res) {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Get single student by ID
async function getStudentById(req, res) {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

// Update student by ID
async function updateStudent(req, res) {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Delete student by ID
async function deleteStudent(req, res) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully', student });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
