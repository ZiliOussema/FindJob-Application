const db = require('./db.js');

module.exports = {
    getById: function(pieceId, callback) {
        db.query("SELECT * FROM piece WHERE id_piece = ?", [pieceId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },
    
    getAll: function(callback) {
        db.query("SELECT * FROM piece", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    create: function(fichier, callback) {
        let sql = "INSERT INTO piece (fichier) VALUES (?)";
        db.query(sql, [fichier], function(err, result) {
            if (err) throw err;
            callback(result.insertId);
        });
    },

    update: function(pieceId, fichier, callback) {
        let sql = "UPDATE piece SET fichier = ? WHERE id_piece = ?";
        db.query(sql, [fichier, pieceId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },

    deleteById: function(pieceId, callback) {
        let sql = "DELETE FROM piece WHERE id_piece = ?";
        db.query(sql, [pieceId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    }
};
