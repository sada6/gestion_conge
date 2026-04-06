const express = require('express');
const router = express.Router();
const { getEmployes, saveEmploye, updateEmploye, deleteEmploye } = require('../controllers/employeController');

// Route GET pour lister les employés
router.get('/', getEmployes);

// Route POST pour ajouter un employé
// POST
router.post('/', saveEmploye);

// Route PUT pour modifier un employé
router.put('/:id', updateEmploye);

// Rotue DELETE pour supprimer un employé
router.delete('/:id', deleteEmploye);

module.exports = router;