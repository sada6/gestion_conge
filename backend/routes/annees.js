const express = require('express');
const router = express.Router();
const { getAnnees, saveAnnee, updateAnnee, deleteAnnee, getDashboardStats, getTableau, getUser } = require('../controllers/anneeController');

// Route GET pour lister les années
router.get('/', getAnnees);

// Route POST pour ajouter un conge obligatoire
// POST
router.post('/', saveAnnee);

// Route PUT pour modifier un conge obligatoire
router.put('/:id', updateAnnee);

// Rotue DELETE pour supprimer un conge obligatoire
router.delete('/:id', deleteAnnee);

// Rotue get au
router.get('/totaux', getDashboardStats);

//route pour le tableau sur l'acceuil.
router.get('/tableau', getTableau);

//connexion
router.get('/users', getUser);



module.exports = router;