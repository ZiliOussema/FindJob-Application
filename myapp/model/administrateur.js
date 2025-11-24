const db = require('./db.js');

module.exports = {
 
    deleteById: function(adminId, callback) {
        let sql = "DELETE FROM administrateur WHERE id_admin = ?";
        db.query(sql, adminId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },

    // Méthode pour récupérer un administrateur par son ID
    getById: function(adminId, callback) {
        let sql = "SELECT * FROM administrateur WHERE id_admin = ?";
        db.query(sql, adminId, function(err, result) {
            if (err) throw err;
            callback(result[0]); 
        });
    },

    // Méthode pour récupérer tous les administrateurs
    getAll: function(callback) {
        let sql = "SELECT * FROM administrateur ";
        db.query(sql, function(err, results) {
            if (err) throw err;
            callback(results); 
        });
    },  
    create : function(id_utilisateur, callback) {
        let sql = "INSERT INTO administrateur (id_admin) VALUES (?)";
        db.query(sql, id_utilisateur, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },

};
