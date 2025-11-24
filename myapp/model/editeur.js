const db = require('./db.js');

module.exports = {
    // Méthode pour insérer une nouvelle entrée dans la table editeur
    insert: function(recruteurId, offreId, validite, callback) {
        let sql = "INSERT INTO editeur (recruteur, offre, validite) VALUES (?, ?, ?)";
        db.query(sql, [recruteurId, offreId, validite], function(err, result) {
            if (err) throw err;
            callback(result.insertId); // Renvoie l'ID de la nouvelle entrée insérée
        });
    },

    // Méthode pour supprimer une entrée dans la table editeur
    delete: function(recruteurId, offreId, callback) {
        let sql = "DELETE FROM editeur WHERE recruteur = ? AND offre = ?";
        db.query(sql, [recruteurId, offreId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour vérifier si une entrée existe déjà dans la table editeur
    exists: function(recruteurId, offreId, callback) {
        let sql = "SELECT * FROM editeur WHERE recruteur = ? AND offre = ?";
        db.query(sql, [recruteurId, offreId], function(err, result) {
            if (err) throw err;
            callback(result.length > 0); // Renvoie true si au moins une entrée correspondante est trouvée
        });
    }
};
