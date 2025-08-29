const http = require('http');
const fs = require('fs');
const path = require('path');
const { parse } = require('url');

const UPLOAD_DIR = '/uploads';

const server = http.createServer((req, res) => {
  const { pathname } = parse(req.url, true);

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Filename');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && pathname === '/upload') {
    const filename = req.headers['x-filename'] || `${Date.now()}-${Math.random().toString(36).substring(7)}.file`;
    const filepath = path.join(UPLOAD_DIR, filename);

    const writeStream = fs.createWriteStream(filepath);
    req.pipe(writeStream);

    writeStream.on('finish', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, filename }));
    });

    writeStream.on('error', (err) => {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    });
  }

  else if (req.method === 'DELETE' && pathname.startsWith('/delete/')) {
    const filename = pathname.split('/delete/')[1];
    const filepath = path.join(UPLOAD_DIR, filename);

    fs.unlink(filepath, (err) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      }
    });
  }

  else if (req.method === 'GET' && pathname === '/files') {
    fs.readdir(UPLOAD_DIR, (err, files) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ files }));
      }
    });
  }

  else if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
    const filename = pathname.split('/uploads/')[1];
    const filepath = path.join(UPLOAD_DIR, filename);

    console.log(req.url)

    fs.readFile(filepath, (err, data) => {
      if (err) {
        console.error(err);
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
      } else {
        const ext = path.extname(filename).toLowerCase();
        const mimeTypes = {
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.png': 'image/png',
          '.gif': 'image/gif',
          '.webp': 'image/webp'
        };
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  }

  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(3001, () => {
  console.log('File API server running on port 3001');
});