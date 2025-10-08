const http = require('http');

const server = http.createServer((req, res) => {

    res.write("<h1>Hello node.js</h1>");
    res.end("server is end");
});

server.listen(3000, () => {
    console.log("server is running");
});