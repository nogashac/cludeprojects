// Simple Node.js REST backend — no npm dependencies.
// Stores todos in todos.json next to this file.
//
// Usage:  node server.js
// API:
//   GET  /api/todos  → returns todos array as JSON
//   PUT  /api/todos  → replaces todos array (body: JSON array)

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT      = 4000;
const DATA_FILE = path.join(__dirname, 'todos.json');

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]', 'utf8');
}

function readTodos() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf8');
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  cors(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url !== '/api/todos') {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  if (req.method === 'GET') {
    json(res, 200, readTodos());
    return;
  }

  if (req.method === 'PUT') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const todos = JSON.parse(body);
        if (!Array.isArray(todos)) throw new Error('Expected array');
        writeTodos(todos);
        json(res, 200, { ok: true });
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Bad request: ' + err.message);
      }
    });
    return;
  }

  res.writeHead(405);
  res.end('Method not allowed');
});

server.listen(PORT, () => {
  console.log(`Todo API →  http://localhost:${PORT}/api/todos`);
  console.log(`Data file → ${DATA_FILE}`);
  console.log('Open index.html in a browser, or serve it with: python3 -m http.server 3000');
});
