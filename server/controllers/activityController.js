const mongoose = require('mongoose');
const Activity = require('../models/activityModel');

// GET all activities
const getActivities = async (request, response) => {
    try {
        const activities = await Activity.find({}).sort({ createdAt: -1 });
        response.status(200).json(activities);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE activity
const createActivity = async (request, response) => {
    const {title, details, date, maxPeople} = request.body;

    try {
        const activity = await Activity.create({title, details, date, maxPeople});
        response.status(200).json(activity);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE activity
const deleteActivity = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This activity does not exist'});
    }

    const activity = await Activity.findOneAndDelete({ _id: id });

    if (!activity) {
        return response.status(404).json({error: 'This activity does not exist'});
    }

    response.status(200).json({activity});
}

// UPDATE activity
const updateActivity = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This activity does not exist'});
    }

    const activity = await Activity.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!activity) {
        return response.status(404).json({error: 'This activity does not exist'});
    }

    response.status(200).json({activity});
}

module.exports = {
    getActivities,
    createActivity,
    deleteActivity,
    updateActivity
}