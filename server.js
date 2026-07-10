const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/destinations', (req, res) => {
  res.sendFile(path.join(__dirname, 'destinations.html'));
});

app.get('/destination/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'destination.html'));
});

app.get('/districts/:district', (req, res) => {
  res.sendFile(path.join(__dirname, 'districts.html'));
});

app.get('/categories/:category', (req, res) => {
  res.sendFile(path.join(__dirname, 'categories.html'));
});

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. ` +
      'Stop the process using this port or set a different PORT environment variable.');
    process.exit(1);
  }
  throw err;
});
