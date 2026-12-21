
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        return res.end('Application is Healthy');
    }

    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
        <h1>Welcome to DevOps CI/CD Project</h1>
        <h2>Node.js Application Running Successfully!</h2>
        <p>Deployed using Jenkins, Docker and AWS EC2</p>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});

