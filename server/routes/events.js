const express = require('express');
const { getEvents, createEvent, deleteEvent, updateEvent } = require('../controllers/eventController');

const router = express.Router();

// GET all events
router.get('/', getEvents);

// POST new event
router.post('/', createEvent);

// DELETE event
router.delete('/:id', deleteEvent);

// UPDATE event
router.patch('/:id', updateEvent);

module.exports = router;