const http = require('http');
// const {join} = require('path');
// const {json} = require('stream/consumers');

//Routing
const server = http.createServer((req, res) => {
    if(req.url === '/'){
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<html>');
    res.write('<head><title>Node Js</title><head>')
    res.write('<body><h1>Home Page </h1></body>')
    res.write('<html>');
    // res.end(JSON.stringify(data));  ---->for json format only use this 
    res.end();
    }
    else if(req.url === '/about'){
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write("About Page");
    res.end();
    
    }
    else if(req.url === '/contact'){
        const data ={name:'Contact Page'}
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
    
    }
    else{
        res.writeHead(404, {'content-type':'text/html'});
        res.end('<h1>Page not Found</h1>')
    }
});

server.listen(4000, () => {
    console.log("Server running at http://localhost:4000");
});