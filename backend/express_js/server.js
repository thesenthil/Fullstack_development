const http = require('http');
const server = http.createServer((req, res) => {
    console.log('URL:', req.url);
    console.log('Method:', req.method);
    if (req.url === '/') {
        res.end('welcome to the home page');
    }else if (req.url === '/about') {
        res.end('welcome to the about page');
    }else if (req.url === '/contact') {
        res.end('welcome to the contact page');
    }else {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h1>404 Page Not Found</h1>');
    }
});
server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});