const connection = require('../db');

// Route pour récupérer tous les employés
const getEmployes = (req, res) => {
  const sql = 'SELECT * FROM employes'; // ta table employes
  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(results); // renvoie les données au frontend Angular
  });
};

// 🔹 Enregistrer un employé
const saveEmploye = (req, res) => {
  const { matricule, nom, prenom, fonction, statut } = req.body;

  const sql = `
    INSERT INTO employes (matricule, nom, prenom, fonction, statut)
    VALUES (?, ?, ?, ?, ?)
  `;

  connection.query(sql, [matricule, nom, prenom, fonction, statut], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    res.status(201).json({
      message: 'Employé ajouté avec succès',
      id: result.insertId
    });
  });
};

// 🔹 Modifier un employé
const updateEmploye = (req, res) => {
  const id = req.params.id;
  const { matricule, nom, prenom, fonction, statut } = req.body;

  const sql = `
    UPDATE employes 
    SET matricule=?, nom=?, prenom=?, fonction=?, statut=?
    WHERE id=?
  `;

  connection.query(sql, [matricule, nom, prenom, fonction, statut, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Employé modifié' });
  });
};

const deleteEmploye = (req, res) => {
  const id = req.params.id;

  const sql = 'DELETE FROM employes WHERE id = ?';

  connection.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur suppression' });
    }

    res.json({ message: 'Employé supprimé avec succès' });
  });
};

module.exports = { getEmployes, saveEmploye, updateEmploye, deleteEmploye };