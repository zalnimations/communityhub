const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    details: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    maxPeople: { type: Number, required: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('Activity', activitySchema);