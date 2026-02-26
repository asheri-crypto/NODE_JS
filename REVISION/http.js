// HTTP module helps us to make servers let's make a simple on

const http = require("http");

const server = http.createServer(
      function(req,res){
       if (req.url == '/'){
         res.writeHead(200,{"content-type": "text/html"});
         res.write("<html><body><p>Welcome to home page</p></body></html>");
         res.end("Thanks for visiting");
       }
     else if (req.url == "/student") {
 
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<html><body><p>This is student Page.</p></body></html>');
        res.end();
 
 }
      else if (req.url == "/admin") {
 
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<html><body><p>This is admin Page.</p></body></html>');
        res.end();
 
 }
     else if(req.url == '/data'){
        res.writeHead(200, {"Content-type" : "application/json"});   
        res.write(JSON.stringify({ message: "Hello World"}));  
        res.end();
    }
      else{
        res.end('Invalid Request!');
      } 
    }

);

server.listen(5000);
console.log("Server is running");