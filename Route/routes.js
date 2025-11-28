import http from 'http';

const server = http.createServer((req , res) =>{
    const url = req.url;
    res.writeHead(200, {'Content-Type' : 'text/plain'});
    if(url === '/'){
        res.end("Wellcome to home page")
    }
    else if(url === '/about'){
        res.writeHead(200, {'Content-Type' : 'text/plain'})
        res.end("wellcome to about page")

    }
    else{
        res.writeHead(404, {'Content-Type': 'plain/text'})
        res.end("404 page not found")
    }
})

const port = 3000;

server.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})