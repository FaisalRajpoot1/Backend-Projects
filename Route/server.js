import http from 'http';

const server = http.createServer((req , res) =>{
    console.log('Request recived')
    res.writeHead(200, {'Content-Type' : 'text/plain'});
})

const port = 3000;

server.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})