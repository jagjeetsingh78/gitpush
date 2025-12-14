const express = require('express'); // 1. Corrected 'exprees' to 'express'
const app = express(); // 2. Corrected 'exprees' to 'express'

app.get('/', (req, res) => {
    // 3. Simple text response is fine
    res.send('Hello World!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    // 4. Added missing closing parenthesis ')' for the app.listen call
});


app.get('/projects', (req, res) => {
    res.json({ 
        // 5. Corrected the structure of the JSON object in 'res.json'. 
        //    'data' should be an array of objects, not a malformed object.
        data: [
            {
                name: "jahan", // 6. Changed semicolon to colon and enclosed string in quotes
                tech: "nodejs" 
            },
            {
                name: "jahan", 
                tech: "nodejs" 
            }
        ]
    });
});

module.exports = app;