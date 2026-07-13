const express = require('express');
const pacienteController = require('../controllers/pacienteController');
const { asyncHandler } = require('../middleware/errorHandler');

const router = express.Router();

router.get('/', asyncHandler(pacienteController.listar));
router.get('/:id', asyncHandler(pacienteController.obtener));
router.post('/', asyncHandler(pacienteController.crear));
router.put('/:id', asyncHandler(pacienteController.actualizar));
router.patch('/:id/estado', asyncHandler(pacienteController.cambiarEstado));
router.delete('/:id', asyncHandler(pacienteController.eliminar));

module.exports = router;
