// console.log("Hello World")

// import fs from "fs"
// console.log("Hello")

// import fs from "fs"
// const createFile = () => {
//     fs.writeFileSync("hello.txt", "Hello! My name is Muhammad Usman Khan")
// }
// createFile()  // Create a tet file name hello.txt

// const readFile = () => {
//     fs.readFileSync("hello.txt", "utf-8")
//     console.log("Read")
// }
// readFile()   // Read a file

// const updateFile = () => {
//     fs.appendFileSync("hello.txt", "\n I am frontend Developer")
// }
// updateFile()

// const deleteFile=()=>{
//     fs.unlinkSync("hello.txt")
// }
// deleteFile()

// import http from "http"
// const PORT = 3000
// const server = http.createServer()
// server.listen(3000,()=>{
//     console.log("Server Running on port 3000")
// })



// const server = http.createServer((req, res)=>{
//     console.log("request", req.url)
// })



import http from "http";

const PORT = 3000;

const server = http.createServer((request, response) => {
    console.log("request", request.url);
    //   console.log("response");
    //   response.end("HEllo WORld");
    if (request.url === "/") {
        response.end("This is Home Page");
    } else if (request.url === "/about") {
        response.end("This is About Page");
    } else if (request.url === "/contact") {
        response.end("This is Contact Page");
    } else {
        response.end("Page not found! 404");
    }
});

server.listen(PORT, () => console.log(`server running`));



