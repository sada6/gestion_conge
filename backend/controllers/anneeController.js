const connection = require('../db');

// Route pour récupérer tous les années
const getAnnees = (req, res) => {
  const sql = 'SELECT * FROM annees ORDER BY id DESC'; // ta table annees

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(results); // renvoie les données au frontend Angular
  });
};

// Route pour récupérer tous les années
const getUser = (req, res) => {
  const sql = 'SELECT * FROM users ORDER BY id DESC'; // ta table annees

  connection.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(results); // renvoie les données au frontend Angular
  });
};

// 🔹 Enregistrer un années
// 🔹 Enregistrer une année
const saveAnnee = (req, res) => {
  const { date_debut, date_fin, statut } = req.body;

  //  Mettre l'année précédente en "Passé"
  const sqlStatut = `
    UPDATE annees
    SET statut = 'Passé'
    WHERE statut = 'En cours'
    ORDER BY id DESC
    LIMIT 1
  `;

  connection.query(sqlStatut, (err, resultStatut) => {
    if (err) {
      console.error('Erreur lors de la mise à jour du statut :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    // Ajouter la nouvelle année
    const sqlInsert = `
      INSERT INTO annees (date_debut, date_fin, statut)
      VALUES (?, ?, ?)
    `;
    connection.query(sqlInsert, [date_debut, date_fin, statut], (err, resultInsert) => {
      if (err) {
        console.error('Erreur lors de l\'insertion :', err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      res.status(201).json({
        message: 'Année ajoutée avec succès',
        id: resultInsert.insertId
      });
    });
  });
};

// 🔹 Modifier un années
const updateAnnee = (req, res) => {
  const id = req.params.id;
  const { date_debut, date_fin,statut } = req.body;

  const sql = `
    UPDATE annees 
    SET date_debut=?, date_fin=?,statut=?
    WHERE id=?
  `;

  connection.query(sql, [date_debut, date_fin, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Année modifiée' });
  });
};

  const deleteAnnee = (req, res) => {
    const id = req.params.id;

    //  Supprimer l'année
    const sqlDelete = 'DELETE FROM annees WHERE id = ?';
    connection.query(sqlDelete, [id], (err, resultDelete) => {
      if (err) {
        console.error('Erreur suppression :', err);
        return res.status(500).json({ error: 'Erreur suppression' });
      }

      //  Mettre la dernière année restante au statut "En cours"
      const sqlUpdateLast = `
        UPDATE annees
        SET statut = 'En cours'
        ORDER BY id DESC
        LIMIT 1
      `;
      connection.query(sqlUpdateLast, (errUpdate, resultUpdate) => {
        if (errUpdate) {
          console.error('Erreur mise à jour statut :', errUpdate);
          return res.status(500).json({ error: 'Erreur mise à jour statut' });
        }

        res.json({ message: 'Année supprimée et dernière année mise à jour avec succès' });
      });
    });
  };


const getDashboardStats = (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM employes) AS total_employes,

      (SELECT COUNT(*) 
      FROM conges 
      WHERE statutc = 'En cours') AS conges_en_cours,

      (SELECT COUNT(*) 
      FROM conges 
      WHERE statutc = 'Expiré') AS conges_expires;
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur dashboard:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    res.json(results[0]);
  });
};


  // Route pour récupérer tous les conge expiré
const getTableau = (req, res) => {

    const sqlAnnee = `SELECT id FROM annees WHERE statut = 'En cours' LIMIT 1`;

    connection.query(sqlAnnee, (err, resultAnnee) => {

      if (err) {
        console.error('Erreur année:', err);
        return res.status(500).json({ error: err.message });
      }

      if (resultAnnee.length === 0) {
        return res.status(400).json({ error: "Aucune année en cours trouvée" });
      }

      const annee_id = resultAnnee[0].id;
      const sqlconge=`
          SELECT 
            c.id,
            c.nbjour_restantc,
            c.date_finc,
            c.statutc,
            e.matricule,
            e.nom,
            e.prenom,
            e.fonction
          FROM conges c
          JOIN employes e ON c.employe_id = e.id
          WHERE c.annee_id=? AND c.statutc <> 'Terminé'
          ORDER BY date_finc DESC
        `;

        connection.query(sqlconge, [annee_id], (err, results) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
          }
          res.json(results); // renvoie les données au frontend Angular
        });
    });
};

module.exports = { getAnnees, saveAnnee, updateAnnee, deleteAnnee, getDashboardStats , getTableau,getUser};