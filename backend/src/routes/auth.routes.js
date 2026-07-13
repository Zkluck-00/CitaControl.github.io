const express = require('express');
const authController = require('../controllers/authController');
const { asyncHandler } = require('../middleware/errorHandler');

const router = express.Router();

router.post('/login', asyncHandler(authController.login));
router.get('/usuarios', asyncHandler(authController.usuarios));

module.exports = router;
