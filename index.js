const express = require('express');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

//middleware to parse JSON requests
app.use(express.json());

//routes

const blog = require('./routes/blog');

//baad me mount karte hai agar phele path rakhna chau to vo bhi rakh sakta hu

app.use('/api/v1', blog);

//datbase connection
const connectWithDB = require('./config/database');
connectWithDB();

//startbthe server 
app.listen(PORT, ()=>{
    console.log(`server is running at port ${PORT}`);
});

//default route

app.get('/', (req, res)=>{
    res.send("<h1> this is home page baby</h1>");
});