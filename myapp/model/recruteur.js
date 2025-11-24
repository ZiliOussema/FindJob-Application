const db = require('./db.js');

module.exports = {
    // Méthode pour récupérer un recruteur par son ID
    getById: function(recruteurId, callback) {
        db.query("SELECT * FROM recruteur WHERE id_recruteur = ?", [recruteurId], function(err, results) {
            if (err) {
                console.error('Error fetching recruteur:', err);
                return callback(err);
            }
            callback(null, results);
        });
    },

    // Méthode pour récupérer tous les recruteurs
    getAll: function(callback) {
        db.query("SELECT * FROM recruteur JOIN utilisateur ON recruteur.id_recruteur = utilisateur.id_utilisateur", 
        function(err, results) {
            if (err) throw err;
            callback(results);
        });
        
    }, 

    // Méthode pour créer un nouveau recruteur
    create: function(valide, organisationId, utilisateurId, callback) {
        let sql = "INSERT INTO recruteur (valide, organisation, id_recruteur) VALUES (?, ?, ?)";
        db.query(sql, [valide, organisationId, utilisateurId], function(err, result) {
            callback(result);
        });
    },
    

    // Méthode pour mettre à jour le statut de validité d'un recruteur
    updateValidity: function(recruteurId, valide, callback) {
        let sql = "UPDATE recruteur SET valide = ? WHERE id_recruteur = ?";
        db.query(sql, [valide, recruteurId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); 
        });
    },

    // Méthode pour supprimer un recruteur par son ID
    deleteById: function(recruteurId, callback) {
        let sql = "DELETE FROM recruteur WHERE id_recruteur = ?";
        db.query(sql, recruteurId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },

};
