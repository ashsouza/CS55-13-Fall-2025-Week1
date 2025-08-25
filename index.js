// CSS-13-Fall-2025-Week01

// use http package (shared code) from node.js

let myhttp = require("http");

// use http package createServer
// runs a web server, local response/web activity 

let myserver = myhttp.createServer(
    function ( myrequest, myresponse ) {
        console.log ( myrequest.url );

        let mytext;
        if (myrequest.url === '/hey') {
            mytext = "Hey there!";
        } else if (myrequest.url === '/hello') {
            mytext = "Hello! Thanks for stopping by.";
        } else if (myrequest.url === '/goodbye') {
            mytext = "Goodbye! See you next time.";
        } else {
            mytext = "Who are you?";
        }

        // writeHead() creates an http response header, includes status code (200 ok)
        myresponse.writeHead(200, { "Content-Type": "text/plain" });

        myresponse.end(mytext + "\n");
    }
);

// then ask http to start listening on a tcp port for http requests
myserver.listen(8080, "127.0.0.1");