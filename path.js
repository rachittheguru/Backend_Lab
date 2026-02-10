const http = require('http');
const fs = require('fs');
const path = require('path');


const server = http.createServer((req, res) => {
  let filePath = '';
  switch (req.url) {
    case '/':
    case '/index':
      filePath = 'index.html';
      break;
    case '/anout':
      filePath = 'anout.html';
      break;
    case '/service':
      filePath = 'service.html';
      break;
    case '/contact':
      filePath = 'contact.html';
      break;
    default:
      filePath = 'error.html';
    };
 fs.readFile(path.join(__dirname, filePath), 'utf-8', (err, data) => {
    if (err) {
      res.end('Server Error');
    } else {
      res.end(data);
    }
  });
});
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});




