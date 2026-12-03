const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    details: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    place: { type: String, required: true, trim: true },
    maxPeople: { type: Number, required: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);