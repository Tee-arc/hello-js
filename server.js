const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Custom middleware to log
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('My Week 2 API');
});

// FIXED: :id not :3
app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  res.json({ message: `User ${id} profile` });
});

app.post('/user', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  res.json({ message: `Hello, ${name}` });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});