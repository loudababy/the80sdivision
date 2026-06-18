const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const port = 5500;

const types = { '.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.ico':'image/x-icon' };

http.createServer((req, res) => {
  let file = path.join(dir, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' });
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => console.log('Server running on port ' + port));
