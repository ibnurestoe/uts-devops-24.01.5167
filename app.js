const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Aplikasi DevOps Berjalan');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});