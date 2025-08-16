const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
    {
        author: { type: String, required: true },
        title: { type: String, required: true },
        content: { type: String, required: true },
        createdDate : { type: Date, default: Date.now },
    }
)

const blogModel = mongoose.model('BlogCollection', blogSchema); 
// modelconstains collection name and schema


// Export the model
module.exports = blogModel ;
