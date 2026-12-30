const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Request logging middleware
app.use((req, res, next) => {
    console.log(`Method: ${req.method}`);
    console.log(`Link: http://localhost:${PORT}${req.originalUrl}`);
    next();
});

// Helper: serve an HTML file using the fs module
function serveHtml(fileName) {
    return (req, res) => {
        const filePath = path.join(__dirname, fileName);
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                console.error(`Error reading ${fileName}:`, err.message);
                return res.status(500).send(`<h1>500 - Error loading ${fileName}</h1>`);
            }
            res.setHeader('Content-Type', 'text/html');
            res.status(200).send(data);
        });
    };
}

// Routes
app.get(['/', '/home'], serveHtml('home.html'));
app.get('/about', serveHtml('about.html'));
app.get('/contact', serveHtml('contact.html'));

// 404 route
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <p>The page you requested does not exist.</p>
        <a href="/">Go to Home</a>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
