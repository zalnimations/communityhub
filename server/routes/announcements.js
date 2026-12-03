const express = require('express');
const { getAnnouncements, createAnnouncement, deleteAnnouncement, updateAnnouncement } = require('../controllers/announcementController');

const router = express.Router();

// GET all announcements
router.get('/', getAnnouncements);

// POST new announcement
router.post('/', createAnnouncement);

// DELETE announcement
router.delete('/:id', deleteAnnouncement);

// UPDATE announcement
router.patch('/:id', updateAnnouncement);

module.exports = router;