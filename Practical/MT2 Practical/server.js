const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose
    .connect('mongodb://localhost:27017/studentDB')
    .then(() => console.log('MongoDB connected to studentDB'))
    .catch((err) => console.log('MongoDB connection error:', err.message));

// 1. Student schema & model (matches existing studentDB.students collection)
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

// 2. Page visit log schema & model (studentDB.visits)
const visitSchema = new mongoose.Schema(
    {
        page: String,
        method: String,
        visitedAt: { type: Date, default: Date.now }
    },
    { versionKey: false }
);
const Visit = mongoose.model('Visit', visitSchema, 'visits');

// 3. Contact form schema & model (studentDB.contacts)
const contactSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        message: { type: String, required: true },
        submittedAt: { type: Date, default: Date.now }
    },
    { versionKey: false }
);
const Contact = mongoose.model('Contact', contactSchema, 'contacts');

// Helper: log page visit into MongoDB without blocking response
function logVisit(req) {
    Visit.create({ page: req.path, method: req.method }).catch((err) =>
        console.log('Visit log error:', err.message)
    );
}

// Helper: serve an HTML file using the fs module
function serveHtml(fileName, errorLabel) {
    return (req, res) => {
        logVisit(req);
        fs.readFile(path.join(__dirname, fileName), 'utf8', (err, data) => {
            if (err) {
                return res.status(500).send(`Error loading ${errorLabel}`);
            }
            res.send(data);
        });
    };
}

// Experiment 6 HTML routes (served via fs module)
app.get('/', serveHtml('home.html', 'Home page'));
app.get('/about', serveHtml('about.html', 'About page'));
app.get('/contact', serveHtml('contact.html', 'Contact page'));

// Save contact form submission to MongoDB (studentDB.contacts)
app.post('/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        await Contact.create({ name, email, message });
        res.send(`
            <!DOCTYPE html>
            <html>
            <head><title>Message Saved</title></head>
            <body>
                <h1>Thank you, ${String(name).replace(/[&<>"']/g, '')}!</h1>
                <p>Your message has been saved to MongoDB (<code>studentDB.contacts</code>).</p>
                <a href="/contact">Back to Contact</a> | <a href="/">Home</a>
            </body>
            </html>
        `);
    } catch (err) {
        res.status(400).send('Error saving contact message: ' + err.message);
    }
});

// View saved contact messages from MongoDB
app.get('/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ submittedAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// View page visit logs from MongoDB
app.get('/visits', async (req, res) => {
    try {
        const visits = await Visit.find().sort({ visitedAt: -1 });
        res.json(visits);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Students REST API (studentDB.students)
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        res.status(400).json({ message: 'Invalid id or data' });
    }
});

app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted', student });
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
