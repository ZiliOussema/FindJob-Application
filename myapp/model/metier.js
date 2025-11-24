const db = require('./db.js');

module.exports = {
    // Méthode pour récupérer un métier par son ID
    getById: function(metierId, callback) {
        db.query("SELECT * FROM metier WHERE id_metier = ?", metierId, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer tous les métiers
    getAll: function(callback) {
        db.query("SELECT * FROM metier ORDER BY intitule", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour créer un nouveau métier
    create: function(intitule, callback) {
        let sql = "INSERT INTO metier (intitule) VALUES (?)";
        db.query(sql, [intitule], function(err, result) {
            if (err) throw err;
            callback(result.insertId);
        });
    },

    // Méthode pour mettre à jour un métier
    update: function(metierId, intitule, callback) {
        let sql = "UPDATE metier SET intitule = ? WHERE id_metier = ?";
        db.query(sql, [intitule, metierId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour supprimer un métier par son ID
    deleteById: function(metierId, callback) {
        let sql = "DELETE FROM metier WHERE id_metier = ?";
        db.query(sql, metierId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour récupérer un métier par son intitulé
    getByIntitule: function(intitule, callback) {
        db.query("SELECT * FROM metier WHERE intitule = ?", [intitule], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },
};
