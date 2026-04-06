const connection = require('../db');

// Route pour récupérer tous les congés
const getConges = (req, res) => {
  const sql = `
    SELECT 
      c.id,
      c.date_debutc,
      c.date_finc,
      c.nbjour_restantc,
      c.statutc,
      c.date_retour,
      c.nbjourc,
      c.type,
      e.id AS employe_id,
      e.matricule,
      e.statut AS employe_statut,
      e.nom,
      e.prenom,
      a.id AS annee_id,
      a.date_debut AS annee_date_debut,
      a.date_fin AS annee_date_fin,
      a.statut AS annee_statut
    FROM conges c
    JOIN employes e ON c.employe_id = e.id
    JOIN annees a ON c.annee_id = a.id
    ORDER BY a.date_debut DESC, e.nom
  `;

  connection.query(sql, (err, results) => {
    if (err) {
      console.error('Erreur récupération congés:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    res.json(results); // renvoie les congés avec toutes les infos
  });
};


// 🔹 Enregistrer un congé (avec mise à jour du nbjour_restant si obligatoire)
const saveConge = (req, res) => {
  const {
    employe_id,
    date_debutc,
    date_finc,
    nbjourc,
    nbjour_restantc,
    type
  } = req.body;

  // 1️⃣ Récupérer l'année en cours
  const sqlAnnee = `
    SELECT id FROM annees 
    WHERE statut = 'En cours' 
    LIMIT 1
  `;

  connection.query(sqlAnnee, (err, result) => {
    if (err) {
      console.error('Erreur récupération année:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (result.length === 0) {
      return res.status(400).json({ error: "Aucune année en cours trouvée" });
    }

    const annee_id = result[0].id;

    // 2️⃣ Insertion du congé
    const sqlInsert = `
      INSERT INTO conges 
      (employe_id, annee_id, date_debutc, date_finc, nbjourc, nbjour_restantc, type)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(
      sqlInsert,
      [employe_id, annee_id, date_debutc, date_finc, nbjourc, nbjour_restantc, type],
      (err, resultInsert) => {
        if (err) {
          console.error('Erreur insertion congé:', err);
          return res.status(500).json({ error: 'Erreur serveur' });
        }

        // 3️⃣ Si le type est obligatoire, mettre à jour congeoblis
        if (type.toLowerCase() === 'obligatoire') {
          const sqlUpdateCongeOblis = `
            UPDATE congeoblis
            SET nbjour_restant = nbjour_restant - ?
            WHERE employe_id = ? AND annee_id = ?
          `;

          connection.query(
            sqlUpdateCongeOblis,
            [nbjourc, employe_id, annee_id],
            (errUpdate, resultUpdate) => {
              if (errUpdate) {
                console.error('Erreur mise à jour congeoblis:', errUpdate);
                // On continue quand même, mais on avertit
              }

              return res.status(201).json({
                message: 'Congé enregistré avec succès',
                id: resultInsert.insertId
              });
            }
          );
        } else {
          // Si pas obligatoire, on renvoie la réponse directement
          return res.status(201).json({
            message: 'Congé enregistré avec succès',
            id: resultInsert.insertId
          });
        }
      }
    );
  });
};



// 🔹 Supprimer un congé et mettre à jour congeoblis si obligatoire
const deleteConge = (req, res) => {
  const id = req.params.id;

  // 1️⃣ Récupérer le congé avant suppression
  const sqlSelect = `
    SELECT employe_id, annee_id, nbjourc, type
    FROM conges
    WHERE id = ?
    LIMIT 1
  `;

  connection.query(sqlSelect, [id], (err, result) => {
    if (err) {
      console.error('Erreur récupération congé:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (result.length === 0) {
      return res.status(404).json({ error: 'Congé non trouvé' });
    }

    const conge = result[0];

    // 2️⃣ Si type obligatoire, mettre à jour congeoblis
    if (conge.type.toLowerCase() === 'obligatoire') {
      const sqlUpdateCongeOblis = `
        UPDATE congeoblis
        SET nbjour_restant = nbjour_restant + ?
        WHERE employe_id = ? AND annee_id = ?
      `;

      connection.query(
        sqlUpdateCongeOblis,
        [conge.nbjourc, conge.employe_id, conge.annee_id],
        (errUpdate, resultUpdate) => {
          if (errUpdate) {
            console.error('Erreur mise à jour congeoblis:', errUpdate);
            // On peut continuer malgré l'erreur ou retourner l'erreur
          }

          // 3️⃣ Supprimer le congé
          const sqlDelete = 'DELETE FROM conges WHERE id = ?';
          connection.query(sqlDelete, [id], (errDelete, resultDelete) => {
            if (errDelete) {
              console.error('Erreur suppression congé:', errDelete);
              return res.status(500).json({ error: 'Erreur suppression' });
            }

            res.json({ message: 'Congé supprimé avec succès et congeoblis mis à jour' });
          });
        }
      );
    } else {
      // Si pas obligatoire, on supprime directement
      const sqlDelete = 'DELETE FROM conges WHERE id = ?';
      connection.query(sqlDelete, [id], (errDelete, resultDelete) => {
        if (errDelete) {
          console.error('Erreur suppression congé:', errDelete);
          return res.status(500).json({ error: 'Erreur suppression' });
        }

        res.json({ message: 'Congé supprimé avec succès' });
      });
    }
  });
};

// 🔹terminer un congé
const updateConge = (req, res) => {
  const id = req.params.id;
  const { date_retour } = req.body;

  const sql = `
    UPDATE conges 
    SET date_retour=?, statutc='Terminé'
    WHERE id=?
  `;

  connection.query(sql, [date_retour, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'conge terminé' });
  });
};


// 🔹 Liste des employés avec nbjour_restant (année en cours)
const getEmployesAvecCongeRestant = (req, res) => {

  // 1 Récupérer l'année en cours
  const sqlAnnee = `SELECT id FROM annees WHERE statut = 'En cours' LIMIT 1`;

  connection.query(sqlAnnee, (err, resultAnnee) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (resultAnnee.length === 0) {
      return res.status(404).json({ error: "Aucune année en cours trouvée" });
    }

    const anneeId = resultAnnee[0].id;

    // 2 Récupérer les employés + nbjour_restant
    const sql = `
      SELECT 
        e.id,
        e.matricule,
        e.nom,
        e.prenom,
        e.fonction,
        e.statut,
        COALESCE(c.nbjour_restant, 0) AS nbjour_restant
      FROM employes e
      LEFT JOIN congeoblis c 
        ON e.id = c.employe_id 
        AND c.annee_id = ?
    `;

    connection.query(sql, [anneeId], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      res.json({
        annee_id: anneeId,
        employes: results
      });
    });

  });
};


// 🔹 Mise à jour quotidienne des congés (statut et nbjour_restant)
  const updateDailyConges = (req, res) => {
    const today = new Date();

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

      const sqlConges = `
        SELECT id, date_debutc, date_finc, nbjour_restantc, statutc
        FROM conges
        WHERE annee_id = ?
      `;

      connection.query(sqlConges, [annee_id], (err, conges) => {

        if (err) {
          console.error('Erreur récupération congés:', err);
          return res.status(500).json({ error: err.message });
        }
        conges.forEach(conge => {
          const statutc = (conge.statutc || '').trim().toLowerCase();
          if(statutc != 'terminé'){
            const dateDebut = new Date(conge.date_debutc);
            const dateFin = new Date(conge.date_finc);
            const diffDays = Math.floor((dateFin - today) / (1000 * 60 * 60 * 24)) + 1;

            let statut = 'En attente';

            if (today >= dateDebut && today <= dateFin) {
              statut = 'En cours';
            } else if (today > dateFin) {
              statut = 'Expiré';
            }

            const sqlUpdate = `
              UPDATE conges 
              SET nbjour_restantc = ?, statutc = ?
              WHERE id = ?
            `;

            connection.query(sqlUpdate, [diffDays, statut, conge.id], (err) => {
              if (err) console.error('Erreur update:', err);
            });
          }
        });

        res.json({ message: 'Mise à jour OK' });
      });
    });
  };


  // Route pour récupérer tous les conge expiré
const getNotifs = (req, res) => {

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
          WHERE c.statutc='Expiré' AND c.annee_id=?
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



module.exports = { getConges, saveConge, deleteConge, updateConge, getEmployesAvecCongeRestant, updateDailyConges,getNotifs };