

// const express = require("express");

// const app = express();

// app.get("/", (req, res) => {

//     res.send("my first express app");
// });

// app.get("/users", (req, res) => {

//     const users = [
//         {
//             id: 1,
//             name: "Raghav"
//         },
//         {
//             id: 2,
//             name: "Rahul"
//         }
//     ];

//     res.json(users);
// });

// app.listen(3000, () => {
//     console.log("Server started on port 3000");
// });




// //Route parameters 
// app.get("/users?name=Raghav&id=1", (req, res) => {

//     const id = req.params.id;

//     res.send(`User ID is ${id}`);
// });

// //Query

//express.json

//proper put and post 
const express = require("express");

const app = express();


let students = [
    {
        id: 1,
        name: "Raghav",
        age: 22,
        course: "CSE"
    },
    {
        id: 2,
        name: "Rahul",
        age: 21,
        course: "ECE"
    }

    // if I'll use post method then I can add new student to this array

    // if I'll use put method then I can update the student in this array

];


// GET - show all students
app.get("/students", (req, res) => {
    res.json(students);
});

// middleware to parse JSON request body ***, this helps to parse the incoming request body in JSON format and makes it available in req.body. Without this middleware, req.body will be undefined for JSON requests.
app.use(express.json()); 

app.post("/students", (req, res) => {

    const student = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };
    
    students.push(student);

    res.status(201).json({
        message: "Student created successfully",
        student: student
    });
});


// PUT - update a student
app.put("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    // find the student with the given id
    const student = students.find(student => student.id === id);

    //if student is not found then retur


    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});

// const express = require("express");

// const app = express();

// const myMiddleware = (req, res, next) => {

//     console.log("Middleware executed");

//     next();
// };

// app.use(myMiddleware);

// app.get("/", (req, res) => {

//     res.send("Hello World");

// });

// app.listen(3000, () => {
//     console.log("Server running");
// });


// const firstMiddleware = (req, res, next) => {

//     console.log("First middleware");

//     next();
// };


// const secondMiddleware = (req, res, next) => {

//     console.log("Second middleware");

//     next();
// };


// app.use(firstMiddleware);
// app.use(secondMiddleware);


// app.get("/", (req, res) => {

//     console.log("Route");

//     res.send("Hello");

// });

// const logger = (req, res, next) => {

//     console.log(req.method, req.url);

//     next();
// };

// app.use(logger);

// const checkAuth = (req, res, next) => {

//     const token = req.headers.authorization;

//     if (!token) {
//         return res.status(401).json({
//             message: "Unauthorized"
//         });
//     }

//     next();
// };

// app.get("/profile", checkAuth, (req, res) => {

//     res.json({
//         message: "Welcome to profile"
//     });

// });