const express = require('express');
const { getUsers, createUser, deleteUser, updateUser } = require('../controllers/userController');

const router = express.Router();

// GET all users
router.get('/', getUsers);

// POST new user
router.post('/', createUser);

// DELETE user
router.delete('/:id', deleteUser);

// UPDATE user
router.patch('/:id', updateUser);

module.exports = router;