const express = require('express');  // ← obligatoire
const cors = require('cors');
const employesRoutes = require('./routes/employes');
const congeOblisRoutes = require('./routes/congeOblis');
const anneesRoutes = require('./routes/annees');
const congesRoutes = require('./routes/conges');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//les routes employes
app.use('/employes', employesRoutes);


//les routes annees/configurations
app.use('/annees', anneesRoutes);


// les routes conge obligatoire
app.use('/congeoblis', congeOblisRoutes);


//les routes congés
app.use('/conges', congesRoutes);


//les routes accueil


//les routes login


// Route test
app.get('/', (req, res) => {
  res.send('Serveur Express fonctionne !');
});

// Démarrage serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});