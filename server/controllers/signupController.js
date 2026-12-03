const mongoose = require('mongoose');
const Signup = require('../models/signupModel');

// GET all signups
const getSignups = async (request, response) => {
    try {
        const signups = await Signup.find({}).sort({ createdAt: -1 });
        response.status(200).json(signups);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE signup
const createSignup = async (request, response) => {
    const {userID, activityID} = request.body;

    try {
        const signup = await Signup.create({userID, activityID});
        response.status(200).json(signup);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE signup
const deleteSignup = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This signup does not exist'});
    }

    const signup = await Signup.findOneAndDelete({ _id: id });

    if (!signup) {
        return response.status(404).json({error: 'This signup does not exist'});
    }

    response.status(200).json({signup});
}

// UPDATE signup
const updateSignup = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This signup does not exist'});
    }

    const signup = await Signup.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!signup) {
        return response.status(404).json({error: 'This signup does not exist'});
    }

    response.status(200).json({signup});
}

module.exports = {
    getSignups,
    createSignup,
    deleteSignup,
    updateSignup
}