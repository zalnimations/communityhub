const mongoose = require('mongoose');
const RSVP = require('../models/rsvpModel');

// GET all rsvps
const getRSVPs = async (request, response) => {
    try {
        const rsvps = await RSVP.find({}).sort({ createdAt: -1 });
        response.status(200).json(rsvps);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE rsvp
const createRSVP = async (request, response) => {
    const {userID, eventID} = request.body;

    try {
        const rsvp = await RSVP.create({userID, eventID});
        response.status(200).json(rsvp);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE rsvp
const deleteRSVP = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This rsvp does not exist'});
    }

    const rsvp = await RSVP.findOneAndDelete({ _id: id });

    if (!rsvp) {
        return response.status(404).json({error: 'This rsvp does not exist'});
    }

    response.status(200).json({rsvp});
}

// UPDATE rsvp
const updateRSVP = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This rsvp does not exist'});
    }

    const rsvp = await RSVP.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!rsvp) {
        return response.status(404).json({error: 'This rsvp does not exist'});
    }

    response.status(200).json({rsvp});
}

module.exports = {
    getRSVPs,
    createRSVP,
    deleteRSVP,
    updateRSVP
}