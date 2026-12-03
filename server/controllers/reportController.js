const mongoose = require('mongoose');
const Report = require('../models/reportModel');

// GET all reports
const getReports = async (request, response) => {
    try {
        const reports = await Report.find({}).sort({ createdAt: -1 });
        response.status(200).json(reports);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// CREATE report
const createReport = async (request, response) => {
    const {title, details, category, place, status, userID, date} = request.body;

    try {
        const report = await Report.create({title, details, category, place, status, userID, date});
        response.status(200).json(report);
    } catch (error) {
        response.status(400).json({error: error.message});
    }
}

// DELETE report
const deleteReport = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This report does not exist'});
    }

    const report = await Report.findOneAndDelete({ _id: id });

    if (!report) {
        return response.status(404).json({error: 'This report does not exist'});
    }

    response.status(200).json({report});
}

// UPDATE report
const updateReport = async (request, response) => {
    const { id } = request.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return response.status(404).json({error: 'This report does not exist'});
    }

    const report = await Report.findOneAndUpdate({ _id: id }, { ...request.body });

    if (!report) {
        return response.status(404).json({error: 'This report does not exist'});
    }

    response.status(200).json({report});
}

module.exports = {
    getReports,
    createReport,
    deleteReport,
    updateReport
}