require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/users');

// Express app
const app = express();

// Middleware
app.use(express.json());
app.use((request, response, next) => {
    console.log(request.path, request.method);
    next();
});

// Routes
app.use('/api/users', userRoutes);

// Connect database
mongoose.connect(process.env.MONGO_URI, {dbName: 'communityhub'})
    .then(() => {
        // Listen for requests
        app.listen(process.env.PORT, () => {
            console.log('connected to database + listening');
        });
    })
    .catch((error) => {
        console.log(error);
    });