const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Root route: Centered and responsive image
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <style>
                    body {
                        background-color: #111;
                        margin: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                        overflow: hidden;
                    }
                    img {
                        max-width: 80%;
                        max-height: 80vh;
                        border: 2px solid #333;
                        box-shadow: 0 0 20px rgba(0,0,0,0.5);
                        object-fit: contain;
                    }
                </style>
            </head>
            <body>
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