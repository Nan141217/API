const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');

// Rutas para préstamos
router.get('/', loanController.getAllLoans);
router.get('/:id', loanController.getLoanById);
router.post('/', loanController.createLoan);
router.put('/:id/return', loanController.returnLoan);
router.delete('/:id', loanController.deleteLoan);

module.exports = router;
