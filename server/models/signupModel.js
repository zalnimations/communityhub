const mongoose = require('mongoose');

const signupSchema = new mongoose.Schema({
    userID: { type: String, required: true, trim: true },
    activityID: { type: String, required: true, trim: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('Signup', signupSchema);