const server=require('http');
const { url } = require('inspector');

const httpserver=server.createServer((req,res)=>
{
   
    if(req.url==="/")
    {

        res.write("<h1>Home page</h1>");
    }

    else if(req.url==="/about")
    {
        res.write("<h1>About page</h1>")

    }

    else{

        res.write("page not found");
    }

    res.end("server is end");
    
})

httpserver.listen(3000,()=>
{
    console.log("server is started");
})
