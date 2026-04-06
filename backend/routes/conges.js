const express = require('express');
const router = express.Router();
const { getConges, saveConge, deleteConge,updateConge,getEmployesAvecCongeRestant, updateDailyConges, getNotifs } = require('../controllers/congeController');

// Route GET pour lister les congés
router.get('/', getConges);

// Route POST pour ajouter un conge obligatoire
// POST
router.post('/', saveConge);

// Route PUT pour modifier un congé
router.put('/:id', updateConge);

// Route DELETE pour supprimer un congé
router.delete('/:id', deleteConge );

router.get('/employes-conge-restant', getEmployesAvecCongeRestant);


router.post('/update-daily', updateDailyConges);

//notification
router.get('/notifs', getNotifs);


module.exports = router;