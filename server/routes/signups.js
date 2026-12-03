const express = require('express');
const { getSignups, createSignup, deleteSignup, updateSignup } = require('../controllers/signupController');

const router = express.Router();

// GET all signups
router.get('/', getSignups);

// POST new signup
router.post('/', createSignup);

// DELETE signup
router.delete('/:id', deleteSignup);

// UPDATE signup
router.patch('/:id', updateSignup);

module.exports = router;