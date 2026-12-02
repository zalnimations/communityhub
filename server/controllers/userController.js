const mongoose = require('mongoose');
const User = require('../models/userModel');

// GET all users
const getUsers = async (request, response) => {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        response.status(200).json(users);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE user
const createUser = async (request, response) => {
    const {name, email, password, role} = request.body;

    try {
        const user = await User.create({name, email, password, role});
        response.status(200).json(user);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE user
const deleteUser = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This user does not exist'});
    }

    const user = await User.findOneAndDelete({ _id: id });

    if (!user) {
        return response.status(404).json({error: 'This user does not exist'});
    }

    response.status(200).json({user});
}

// UPDATE user
const updateUser = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This user does not exist'});
    }

    const user = await User.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!user) {
        return response.status(404).json({error: 'This user does not exist'});
    }

    response.status(200).json({user});
}

module.exports = {
    getUsers,
    createUser,
    deleteUser,
    updateUser
}