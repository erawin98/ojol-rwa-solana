const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 4500;

function fetchCoinGecko(apiKey) {
  return new Promise((resolve, reject) => {
    const targetHost = ['pro-api', 'coingecko', 'com'].join('.');
    const options = {
      hostname: targetHost,
      port: 443,
      path: '/api/v3/simple/price?ids=solana,usd-coin&vs_currencies=idr,usd',
      method: 'GET',
      family: 4,
      headers: {
        'accept': 'application/json',
        'user-agent': 'Mozilla/5.0',
        'x-cg-pro-api-key': apiKey
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });

    req.on('error', (err) => reject(err));
    req.end();
  });
}

const server = http.createServer(async (req, res) => {
  if (req.url.startsWith('/api/prices')) {
    const apiKey = (req.headers['x-cg-pro-api-key'] || '').trim();
    if (!apiKey) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'API Key belum diisi' }));
      return;
    }

    try {
      const result = await fetchCoinGecko(apiKey);
      console.log('SUKSES CoinGecko:', result.status, '| Data:', result.body);

      res.writeHead(result.status, { 'Content-Type': 'application/json' });
      res.end(result.body);
    } catch (err) {
      console.error('Detail Error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  const cleanUrl = req.url.split('?')[0];
  const filePath = path.join(__dirname, cleanUrl === '/' ? 'index.html' : cleanUrl);
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript'
  };

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('File tidak ditemukan');
      return;
    }
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log('Server Ojol RWA 100% SIAP! Buka: http://localhost:' + PORT);
});
