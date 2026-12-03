const mongoose = require('mongoose');

const rsvpSchema = new mongoose.Schema({
    userID: { type: String, required: true, trim: true },
    eventID: { type: String, required: true, trim: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('RSVP', rsvpSchema);