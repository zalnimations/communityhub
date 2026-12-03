require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const activityRoutes = require('./routes/activities');
const announcementRoutes = require('./routes/announcements');
const eventRoutes = require('./routes/events');
const reportRoutes = require('./routes/reports');
const rsvpRoutes = require('./routes/rsvps');
const signupRoutes = require('./routes/signups');
const userRoutes = require('./routes/users');

// Express app
const app = express();

// Middleware
app.use(express.json());
app.use((request, response, next) => {
    console.log(request.path, request.method);
    next();
});
app.use(cors());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/rsvps', rsvpRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/signups', signupRoutes);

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