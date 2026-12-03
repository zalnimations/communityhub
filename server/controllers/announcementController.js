const mongoose = require('mongoose');
const Announcement = require('../models/announcementModel');

// GET all announcements
const getAnnouncements = async (request, response) => {
    try {
        const announcements = await Announcement.find({}).sort({ createdAt: -1 });
        response.status(200).json(announcements);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE announcement
const createAnnouncement = async (request, response) => {
    const {title, message, category, datePosted, poster} = request.body;

    try {
        const announcement = await Announcement.create({title, message, category, datePosted, poster});
        response.status(200).json(announcement);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE announcement
const deleteAnnouncement = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This announcement does not exist'});
    }

    const announcement = await Announcement.findOneAndDelete({ _id: id });

    if (!announcement) {
        return response.status(404).json({error: 'This announcement does not exist'});
    }

    response.status(200).json({announcement});
}

// UPDATE announcement
const updateAnnouncement = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This announcement does not exist'});
    }

    const announcement = await Announcement.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!announcement) {
        return response.status(404).json({error: 'This announcement does not exist'});
    }

    response.status(200).json({announcement});
}

module.exports = {
    getAnnouncements,
    createAnnouncement,
    deleteAnnouncement,
    updateAnnouncement
}