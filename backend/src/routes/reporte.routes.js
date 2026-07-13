const express = require('express');
const reporteController = require('../controllers/reporteController');
const { asyncHandler } = require('../middleware/errorHandler');

const router = express.Router();
router.get('/resumen', asyncHandler(reporteController.resumen));
module.exports = router;
