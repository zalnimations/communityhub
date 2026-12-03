const express = require('express');
const { getRSVPs, createRSVP, deleteRSVP, updateRSVP } = require('../controllers/rsvpController');

const router = express.Router();

// GET all rsvps
router.get('/', getRSVPs);

// POST new rsvp
router.post('/', createRSVP);

// DELETE rsvp
router.delete('/:id', deleteRSVP);

// UPDATE rsvp
router.patch('/:id', updateRSVP);

module.exports = router;