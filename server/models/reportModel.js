const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    details: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Infrastructure', 'Health & Safety', 'Emergency', 'Other'], default: 'Other' },
    place: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Pending for review', 'Reviewing', 'In progress', 'Resolved'], default: 'Pending for review' },
    userID: { type: String, required: true, trim: true },
    date: { type: Date, required: true }
    }, 
    { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);