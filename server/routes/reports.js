const express = require('express');
const { getReports, createReport, deleteReport, updateReport } = require('../controllers/reportController');

const router = express.Router();

// GET all reports
router.get('/', getReports);

// POST new report
router.post('/', createReport);

// DELETE report
router.delete('/:id', deleteReport);

// UPDATE report
router.patch('/:id', updateReport);

module.exports = router;