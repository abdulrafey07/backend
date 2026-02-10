// console.log("Server is starting...");

// const http = require("http");

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/plain'});
//     res.end('hello world\n');
// });

// server.listen(3000, ()=> {
//     console.log("Server is running on port 3000");
// });


//CLASS-2
//NOde js code to read a file using fs module

// const http = require("http");

// const server = http.createServer((req, res) => {
//     if(req.url === "/"){
//         res.write("Welcome to default page");
//         res.end();
//     }

//     else if(req.url === "/login"){
//         setTimeout(() => {
//             res.write(("login page"));
//             res.end();
//         }, 2000);
//     }

//     else if(req.url === "/logout"){
//         res.write(("This is a logout page"));
//         res.end();
//     }
//     else{
//         res.write("Page not found");
//         res.end();
//     }
// });

// function fetchData(callback){
//     setTimeout(() => {
//         callback( {id: 1, name: "Anurag", age: 25});
//     }, 2000);
// }

// fetchData((data) => {
//     console.log("Fetched data:", data);
// })

// server.listen(3000, ()=> {
//     console.log("Server is running on port 3000");
// });





//express code, its eaiser to write and maintain than http module code in nodejs

//const express = require("express");
import express from "express"; //you have to add "type": "module" in package.json to use this syntax, otherwise you will get error: SyntaxError: Cannot use import statement outside a module
const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to the default page");
});

app.get("/login", (req, res) => {
    setTimeout(() => {
        res.send("This is the login page");
    }, 2000);   
});

app.get("/logout", (req, res)=> {
    res.send("This is the logout page");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
