const mysql = require('mysql2');

// Créer la connexion à MySQL
const connection = mysql.createConnection({
  host: 'localhost',     // serveur MySQL WAMP
  user: 'root',          // utilisateur MySQL par défaut
  password: '',          // mot de passe par défaut WAMP (souvent vide)
  database: 'dbconge'  // le nom de ta base de données
});

// Connecter et vérifier
connection.connect(err => {
  if (err) {
    console.error('Erreur de connexion MySQL:', err);
  } else {
    console.log('Connecté à MySQL !');
  }
});

module.exports = connection;