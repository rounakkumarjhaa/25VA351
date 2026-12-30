const express = require('express');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        project: '25VA351 Experiment 10 — Express + MongoDB Student API',
        status: 'ok',
        endpoints: [
            'POST /students',
            'GET /students',
            'GET /students/:id',
            'PUT /students/:id',
            'DELETE /students/:id'
        ]
    });
});

app.use('/students', studentRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

module.exports = app;
