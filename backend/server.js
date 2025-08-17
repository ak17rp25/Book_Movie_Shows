//created file server.js
//framework which works as a middle
const express = require('express');
const mongoose = require('mongoose');
const authRouter = require("./routes/Auth")
const cors = require("cors");



//database is connected to backend
mongoose.connect('mongodb://localhost:27017/').then(()=>{
    console.log("Database connected");
})


const server = express();

server.use(express.json());
server.use(cors());

server.use("/api",authRouter);

server.listen(3000,()=>{
    console.log("Server Running on Port 3000");
});

//data is stored in what form in database 
//signup
//username,mobileno,password,