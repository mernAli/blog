const express = require('express');
const mongoose = require('mongoose');
const ejs = require('ejs');

// Import the database connection configuration
const connectionDB = require('./config/dbConfig');
connectionDB();

// Import the blog model
const blogModel = require('./model/dbModel');

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//midleware to check whether the middleware is working or not
app.use((req, res, next) => {
    console.log("middleware is working");
    next();
    
})

//set view engine to ejs
app.set('view engine', 'ejs');

// Route to render the home page
app.get('/', (req, res) => {
    res.render('home', { title: 'Home page' });
})

app.get('/postBlog', (req, res) => {
    res.render('postBlog', { title: 'Post Blog' });
})


//post method to save blog data
app.post('/postBlog', async (req, res) => {
    console.log("Request body:", req.body);
    const { author, title, content,  createdDate } = req.body;
    
    const blog = new blogModel({
        author,
        title,
        content,
        createdDate: createdDate ? new Date(createdDate) : Date.now(),
    })
    
    const blogData = await blog.save();
    console.log("Blog saved:", blogData);  

    res.render('home', { title: 'Home page' });
})
// Route to render the post blog page
app.get('/viewBlog',async(req,res) =>{
    const blogs = await blogModel.find();
    console.log("Blogs:", blogs);
    res.render('viewBlog', { title: 'View Blogs' , blogs: blogs });
})

//server
const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});