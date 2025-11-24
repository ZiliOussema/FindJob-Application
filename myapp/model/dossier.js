const db = require('./db.js');

module.exports = {
    // Méthode pour insérer une nouvelle entrée dans la table dossier
    insert: function(candidatureId, pieceId, callback) {
        let sql = "INSERT INTO dossier (candidature, piece) VALUES (?, ?)";
        db.query(sql, [candidatureId, pieceId], function(err, result) {
            if (err) throw err;
            callback(result.insertId); // Renvoie l'ID de la nouvelle entrée insérée
        });
    },

    // Méthode pour supprimer une entrée dans la table dossier
    delete: function(candidatureId, pieceId, callback) {
        let sql = "DELETE FROM dossier WHERE candidature = ? AND piece = ?";
        db.query(sql, [candidatureId, pieceId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour récupérer toutes les pièces associées à une candidature
    getPiecesByCandidature: function(candidatureId, callback) {
        let sql = "SELECT piece.fichier FROM dossier JOIN piece ON dossier.piece = piece.id_piece WHERE dossier.candidature = ?";
        db.query(sql, [candidatureId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 
};
