/ // Express is a Node.js web framework.
// // JavaScript → Node.js → Express

// // JavaScript
// // The programming language.

// // Node.js
// // Lets JavaScript run outside the browser, including on servers.

// // Express
// // Gives Node.js convenient tools for building web servers and APIs.

// // The fundamental cycle is:
// // Client → Request → Server → Response → Client

// // import express from "express";
// // const app = express(); [express() creates an Express application. We store that application inside the variable 'app']

// // we see this quite often
// // app.get(...)
// // app.post(...)
// // app.use(...)
// // app.listen(...)

// // app.get('/home',...) [The .get() refers to an HTTP GET request.]
// // get => recieve resorce/data
// // post => send some data
// // put => update/replace data
// // patch => partially update data
// // delete => delete data

// // app.get("/home",...) [The '/' represents the path,For example: https://mywebsite.com/home]

// // What is a route?

// // A route is essentially a combination of:
// // HTTP method + path + what should happen
// // A route defines how a server should respond when a particular HTTP method and URL path are requested.

// // app.get("/",(req,res) => {
// //         ^        ^
// //         path    function

// // });



// // What are req and res?
// // (req,res) => {

// // }

// // req => It contains information about what the client sent to the server.

// // For example:
// // URL
// // parameters
// // query data
// // request body
// // headers
// // etc.

// // res => server send something back to client
// // ex: res.send("Hello");



// //Express code
// // import express from "express";

// // const app = express();

// // app.get('/',(req,res)=>{
// //     res.send("hello world");
// // });

// // app.listen(3000); [http://localhost:3000]



// const express = require('express');

// const app = express();

// app.get("/",(req,res)=>{
//     res.json({
//         message:"API is running"
//     });
// });

// app.get("/users",(req,res)=>{
//     res.json({
//         message:"All users"
//     });
// });

// app.get("/users/:id",(req,res)=>{
//     const id = req.params.id;
//     res.json({
//         message:"User found",
//         id:id
//     });
// });



// app.post("/users",(req,res)=>{
//     const user = req.body;
//     res.status(201).json({
//         message:"User created",
//         user:user
//     });
// })





// app.listen(3000,()=>{
//     console.log('server started');
// });



// import express from "express";

// const app = express();

// // Middleware to parse JSON request bodies
// app.use(express.json());

// // Sample data
// let students = [
//   { id: 1, name: "Akshay", age: 22, course: "MERN" },
//   { id: 2, name: "Kartick", age: 24, course: "MERN" }
// ];

// // GET all students
// app.get("/students", (req, res) => {
//   res.json(students);
// });

// // POST a new student
// app.post("/students", (req, res) => {
//   const { name, age, course } = req.body;

//   const student = {
//     id: students.length + 1,
//     name,
//     age,
//     course
//   };

//   students.push(student);

//   res.status(201).json({
//     message: "Student was added",
//     student
//   });
// });

// // PUT (update) an existing student by ID
// app.put("/students/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const student = students.find(s => s.id === id);

//   if (!student) {
//     return res.status(404).json({ message: "Student not found" });
//   }

//   const { name, age, course } = req.body;

//   student.name = name;
//   student.age = age;
//   student.course = course;

//   res.json({
//     message: "Student was updated",
//     student
//   });
// });

// // Start server
// app.listen(1400, () => {
//   console.log("Server running on port 1400");
// });



// const express = require("express");

// const app = express();



// const firstMiddleware = (res,req,next) =>{
//     console.log('First Middleware executed');
//     next();
// };

// const secondMiddleware = (res,req,next) =>{
//     console.log('Second Middleware executed');
//     next();
// };

// app.use(firstMiddleware);
// app.use(secondMiddleware);



// const logger = (req,res,next)=>{
//     console.log(req.method,req.url);
//     next();
// }

// app.use(logger);

// const checkAuth =(req,res,next) =>{
//     const token = req.headers.authorization;

//     if(!token){
//         return res.status(401).json({
//             message:'Unauthorized'
//         });
//     }
//     next();
// }

// app.get('/profile',checkAuth,(req,res)=>{
//     res.json({
//         message:"Welcome to profile"
//     });
// });





// app.listen(3000,()=>{
//     console.log('listening to port 3000');
// });











// const express = require("express");

// const app = express();
// app.use(express.json());

// const todos = [
//     { id: 1, age: 23, name: 'aj' },
//     { id: 2, age: 22, name: 'bj' },
//     { id: 3, age: 21, name: 'cj' },
//     { id: 4, age: 20, name: 'dj' }
// ];

// app.post('/todos', (req, res) => {
//     const { id, age, name } = req.body;

//     // Check if id already exists
//     const exists = todos.find(todo => todo.id === id);
//     if (exists) {
//         return res.status(400).json({ message: "id already exists" });
//     }

//     const newTodo = { id, age, name };
//     todos.push(newTodo);

//     res.status(201).json({
//         message: "Todo added successfully",
//         todo: newTodo
//     });
// });



// app.get('/', (req, res) => {
//     res.json({ message: 'success' });
// });

// app.listen(3000, () => {
//     console.log('listening on port 3000');
// });







//#########################



// const express = require("express");
// const app = express();

// app.use(express.json());

// let movies = [
//     { id: 1, name: 'don', year: 2006 },
//     { id: 2, name: 'don 2', year: 2008 },
//     { id: 3, name: 'don 3', year: 2010 }
// ];

// let nextId = 4;

// app.get('/',(req,res)=>{
//     res.send('Welcome to the Movie API');
// });

// app.get('/movies', (req, res) => {
//     res.json(movies);
// });

// app.get('/movies/:name', (req, res) => {
//     const movie = movies.find(m => m.name.toLowerCase() === req.params.name.toLowerCase());
//     if (!movie) {
//         return res.status(404).json({ message: "Movie not found" });
//     }
//     res.json(movie);
// });

// app.post('/movies', (req, res) => {
//     const { name, year } = req.body;

//     if (!name) {
//         return res.status(400).json({ message: "Movie name is required" });
//     }

//     const newMovie = {
//         id: nextId++,
//         name,
//         year: year || null
//     };

//     movies.push(newMovie);
//     res.status(201).json({ message: "Movie added successfully", movie: newMovie });
// });

// app.put('/movies/:name', (req, res) => {
//     const movie = movies.find(m => m.name.toLowerCase() === req.params.name.toLowerCase());
//     if (!movie) {
//         return res.status(404).json({ message: "Movie not found" });
//     }

//     if (req.body.year !== undefined) {
//         movie.year = req.body.year;
//     }
//     res.json({ message: "Movie updated successfully", movie });
// });

// app.delete('/movies/:name', (req, res) => {
//     const index = movies.findIndex(m => m.name.toLowerCase() === req.params.name.toLowerCase());
//     if (index === -1) {
//         return res.status(404).json({ message: "Movie not found" });
//     }

//     const deleted = movies.splice(index, 1);
//     res.json({ message: "Movie deleted successfully", movie: deleted[0] });
// });

// app.listen(3000, () => {
//     console.log('Listening on port 3000');
// });











//####################

// const express = require("express");
// const app = express();

// app.use(express.json());



// const globalLogger = (req, res, next) => {
//     console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
//     next();
// };

// const globalAuth = (req, res, next) => {
//     if (req.headers['x-auth-token']) {
//         next();
//     } else {
//         res.status(401).json({ message: "Auth token missing" });
//     }
// };



// app.use(globalLogger);
// app.use(globalAuth);



// const todoMiddleware = (req, res, next) => {
//     console.log("Todo route middleware triggered");
//     next();
// };

// const userMiddleware = (req, res, next) => {
//     console.log("User route middleware triggered");
//     next();
// };



// app.get("/todos", todoMiddleware, (req, res) => {
//     res.json([{ id: 1, task: "Learn Express" }, { id: 2, task: "Build API" }]);
// });

// app.post("/todos", todoMiddleware, (req, res) => {
//     const todo = req.body;
//     res.status(201).json({ message: "Todo created", todo });
// });



// app.get("/users", userMiddleware, (req, res) => {
//     res.json([{ id: 1, name: "Amjad" }, { id: 2, name: "Ali" }]);
// });

// app.post("/users", userMiddleware, (req, res) => {
//     const user = req.body;
//     res.status(201).json({ message: "User created", user });
// });



// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

//############################







// const express = require("express");
// const app = express();

// app.use(express.json());

// // --------------------
// // Student Middleware
// // --------------------
// const validateStudent = (req, res, next) => {
//     const { name, age, id } = req.body;

//     // If no body at all
//     if (!req.body || Object.keys(req.body).length === 0) {
//         return res.status(404).json({ message: "Request body is required" });
//     }

//     // Check required fields
//     if (!name || !age || !id) {
//         return res.status(400).json({ message: "name, age, and id are required" });
//     }

//     // Age validation
//     if (age <= 18) {
//         return res.status(400).json({ message: "Age must be greater than 18" });
//     }

//     // If everything is valid
//     next();
// };

// // --------------------
// // Routes
// // --------------------
// app.post("/students", validateStudent, (req, res) => {
//     const student = req.body;
//     res.status(201).json({ message: "Student added successfully", student });
// });

// app.get("/students", (req, res) => {
//     res.json([{ id: 1, name: "Ali", age: 20 }]);
// });

// // --------------------
// // Server
// // --------------------
// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

const students = [
    { id: 1, name: "Amjad", age: 20 },
    { id: 2, name: "Ali", age: 22 },
    { id: 3, name: "Zaid", age: 21 }
];

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/students", (req, res) => {
    const { name, age } = req.body;
    const newStudent = { id: students.length + 1, name, age };
    students.push(newStudent);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
