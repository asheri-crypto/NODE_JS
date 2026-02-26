const express = require('express');
const app = express();

// GET — used to GET/retrieve data
app.get('/users', (req, res) => {
    res.send('Getting all users');
});

// POST — used to CREATE/send new data
app.post('/users', (req, res) => {
    res.send('Creating a new user');
});

// PUT — used to UPDATE existing data
app.put('/users', (req, res) => {
    res.send('Updating a user');
});

// DELETE — used to DELETE data
app.delete('/users', (req, res) => {
    res.send('Deleting a user');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});