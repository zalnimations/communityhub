const mongoose = require('mongoose');
const Event = require('../models/eventModel');

// GET all events
const getEvents = async (request, response) => {
    try {
        const events = await Event.find({}).sort({ createdAt: -1 });
        response.status(200).json(events);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE event
const createEvent = async (request, response) => {
    const {title, details, date, place, maxPeople} = request.body;

    try {
        const event = await Event.create({title, details, date, place, maxPeople});
        response.status(200).json(event);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE event
const deleteEvent = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This event does not exist'});
    }

    const event = await Event.findOneAndDelete({ _id: id });

    if (!event) {
        return response.status(404).json({error: 'This event does not exist'});
    }

    response.status(200).json({event});
}

// UPDATE event
const updateEvent = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This event does not exist'});
    }

    const event = await Event.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!event) {
        return response.status(404).json({error: 'This event does not exist'});
    }

    response.status(200).json({event});
}

module.exports = {
    getEvents,
    createEvent,
    deleteEvent,
    updateEvent
}