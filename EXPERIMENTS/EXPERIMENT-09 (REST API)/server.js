const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health / root route
app.get('/', (req, res) => {
    res.json({
        message: 'Student REST API (Express + MongoDB) is running',
        endpoints: [
            'POST /students',
            'GET /students',
            'GET /students/:id',
            'PUT /students/:id',
            'DELETE /students/:id'
        ]
    });
});

// Student routes
app.use('/students', studentRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Connect to MongoDB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
