const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Root route: Only displays the image
app.get('/', (req, res) => {
    res.send(`
        <html>
            <body style="background: #111; display: flex; justify-content: center; align-items: center; height: 100vh;">
                <img src="/download?file=image.png">
            </body>
        </html>
    `);
});

// Vulnerable endpoint
app.get('/download', (req, res) => {
    const fileName = req.query.file;
    const filePath = path.join(__dirname, 'public', 'images', fileName);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.status(404).send("Error: File not found.");
        } else {
            res.send(data);
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server active on port ${PORT}`);
});