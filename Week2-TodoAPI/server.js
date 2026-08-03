const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const USERS = { admin: 'password123' };

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password || USERS[username] !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ token: 'header.payload.signature' });
});

let TASKS = [{ id: 1, title: 'Buy groceries', done: false }];

app.get('/api/tasks', (req, res) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ error: 'No token provided' });
  res.json(TASKS);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
