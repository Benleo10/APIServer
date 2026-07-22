const http = require('http');
const server = http.createServer((req,res)=>{
    if(req.method === "GET" && req.url === "/home") /* APi Server */
    {
        res.write("Welcome Home Client");
        res.end();
    }
});
server.listen(3000,()=>{
    console.log("Servver Running");
})