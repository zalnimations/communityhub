const express = require('express');
const { getActivities, createActivity, deleteActivity, updateActivity } = require('../controllers/activityController');

const router = express.Router();

// GET all activities
router.get('/', getActivities);

// POST new activity
router.post('/', createActivity);

// DELETE activity
router.delete('/:id', deleteActivity);

// UPDATE activity
router.patch('/:id', updateActivity);

module.exports = router;