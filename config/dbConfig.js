const mongoose = require('mongoose');

function mongooseConnection() {
    mongoose.connect('mongodb://127.0.0.1:27017/blogDB', {})
        .then(() => console.log('MongoDB connected successfully'))
        .catch(err => console.error('MongoDB connection error:', err));
}

module.exports = mongooseConnection;