const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Event', 'Urgent', 'Reminder', 'Miscellaneous'], default: 'Event' },
    datePosted: { type: Date, required: true },
    poster: { type: String, required: true, trim: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('Announcement', announcementSchema);