const connection = require('../db');

// Route pour récupérer tous les conge obligatoire
const getCongeoblis = (req, res) => {
  const sql = `
    SELECT 
      c.id,
      c.nbjour,
      c.nbjour_restant,
      e.id AS employe_id,
      e.matricule,
      e.nom,
      e.prenom,
      e.fonction,
      e.statut,
      a.id AS annee_id,
      a.date_debut,
      a.date_fin
    FROM congeoblis c
    JOIN employes e ON c.employe_id = e.id
    JOIN annees a ON c.annee_id = a.id
    ORDER BY a.date_fin DESC, e.nom ASC
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur serveur :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    res.json(results);
  });
};

// 🔹 Enregistrer un congeObligatoire
const saveCongeoblis = (req, res) => {
  const { annee_id, employe_id, nbjour, nbjour_restant } = req.body;

  const sql = `
    INSERT INTO congeoblis (annee_id, employe_id, nbjour, nbjour_restant)
    VALUES (?, ?, ?, ?)
  `;

  connection.query(sql, [annee_id, employe_id, nbjour, nbjour_restant], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    res.status(201).json({
      message: 'conge obligatoire ajouté avec succès',
      id: result.insertId
    });
  });
};

// 🔹 Modifier un congeObligatoire
const updateCongeoblis = (req, res) => {
  const id = req.params.id;
  const { nbjour, nbjour_restant } = req.body;

  const sql = `
    UPDATE congeoblis 
    SET nbjour=?, nbjour_restant=?
    WHERE id=?
  `;

  connection.query(sql, [nbjour, nbjour_restant, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'conge obligatoire modifié' });
  });
};

const deleteCongeoblis = (req, res) => {
  const id = req.params.id;

  const sql = 'DELETE FROM congeoblis WHERE id = ?';

  connection.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur suppression' });
    }

    res.json({ message: 'conge obligatoire supprimé avec succès' });
  });
};


// 🔹 Employés sans congé pour l'année en cours
const getEmployesSansConge = (req, res) => {

  // 🔹 1. récupérer l'année en cours
  const sqlAnnee = `
    SELECT id, date_debut, date_fin,statut
    FROM annees
    WHERE statut = 'En cours'
    LIMIT 1
  `;

  connection.query(sqlAnnee, (err, anneeResult) => {
    if (err) return res.status(500).json(err);

    if (anneeResult.length === 0) {
      return res.status(404).json({ message: "Aucune année en cours" });
    }

    const annee = anneeResult[0];

    // 🔹 2. récupérer les employés sans congé pour cette année
    const sqlEmployes = `
      SELECT *
      FROM employes
      WHERE id NOT IN (
        SELECT employe_id
        FROM congeoblis
        WHERE annee_id = ?
      )
    `;

    connection.query(sqlEmployes, [annee.id], (err, employesResult) => {
      if (err) return res.status(500).json(err);

      // 🔥 réponse combinée
      res.json({
        annee: annee,
        employes: employesResult
      });
    });
  });
};

module.exports = { getCongeoblis, saveCongeoblis, updateCongeoblis, deleteCongeoblis , getEmployesSansConge};