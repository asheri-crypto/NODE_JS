const express = require('express');
const app = express();

// Application-level middleware
// app.use() means run this for ALL requests
app.use((req, res, next) => {
    console.log('Someone made a request!');
    console.log('Method:', req.method);   // GET, POST etc
    console.log('URL:', req.url);         // /home, /users etc
    console.log('Time:', new Date());     // when it happened
    next(); // MUST call next() to continue
});

// This route only runs AFTER the middleware above
app.get('/', (req, res) => {
    res.send('Homepage');
});

app.get('/about', (req, res) => {
    res.send('About page');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});