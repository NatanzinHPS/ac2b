const express = require('express');
const router = express.Router();
const professoresController = require('../controllers/professoresController');

router.get('/', professoresController.listarTodos);
router.get('/departamento/:departamento', professoresController.listarPorDepartamento);
router.get('/:id', professoresController.buscarPorId);
router.get('/:id/turmas', professoresController.listarTurmas);
router.put('/:id', professoresController.atualizar);
router.post('/:id/turmas', professoresController.adicionarTurma);
router.delete('/:id', professoresController.remover);

module.exports = router;