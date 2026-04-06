const express = require('express');
const router = express.Router();
const { getCongeoblis, saveCongeoblis, updateCongeoblis, deleteCongeoblis, getEmployesSansConge } = require('../controllers/congeObliController');

// Route GET pour lister les conge obligatoire
router.get('/', getCongeoblis);

// Route POST pour ajouter un conge obligatoire
// POST
router.post('/', saveCongeoblis);

// Route PUT pour modifier un conge obligatoire
router.put('/:id', updateCongeoblis);

// Rotue DELETE pour supprimer un conge obligatoire
router.delete('/:id', deleteCongeoblis);

// Route GET pour récupérer les employés sans congé pour l'année en cours
router.get('/employes-sanscb', getEmployesSansConge);

module.exports = router;