const db = require('./db.js');

module.exports = {
    // Méthode pour insérer une nouvelle candidature dans la table candidature
    insert: function(dateCandidature, idOffre, idUtilisateur, callback) {
        let sql = "INSERT INTO candidature (date_candidature, id_offre, id_utilisateur) VALUES (?, ?, ?)";

        db.query(sql, [dateCandidature, idOffre, idUtilisateur], function(err, result) {
            if (err) throw err;
            callback(result.insertId); 
        });
    },

    // Méthode pour supprimer une candidature de la table candidature
    delete: function(candidatureId, callback) {
        let sql = "DELETE FROM candidature WHERE id_candidature = ?";
        db.query(sql, candidatureId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour récupérer toutes les candidatures
    getAll: function(callback) {
        let sql = "SELECT candidature.*, utilisateur.nom AS nom_utilisateur, utilisateur.prenom AS prenom_utilisateur, utilisateur.adresseMail AS adresse_mail_utilisateur, utilisateur.telephone AS telephone_utilisateur, offre_emploi.etat AS etat_offre, offre_emploi.date_validation AS date_validation_offre, offre_emploi.indication AS indication_offre, offre_emploi.nb_piece AS nb_piece_offre, offre_emploi.descriptif AS descriptif_offre FROM candidature JOIN utilisateur ON candidature.id_utilisateur = utilisateur.id_utilisateur JOIN offre_emploi ON candidature.id_offre = offre_emploi.id_offre;";
        db.query(sql, function(err, results) {
            if (err) throw err;
            callback(results); 
        });
    },

    // Méthode pour récupérer les candidatures liées aux offres d'un recruteur spécifique
    getCandidaturesByRecruteurId: function(recruteurId, callback) {
        let sql = `
            SELECT candidature.*, utilisateur.nom AS nom_utilisateur, utilisateur.prenom AS prenom_utilisateur, utilisateur.adresseMail AS adresse_mail_utilisateur, utilisateur.telephone AS telephone_utilisateur, offre_emploi.etat AS etat_offre, offre_emploi.date_validation AS date_validation_offre, offre_emploi.indication AS indication_offre, offre_emploi.nb_piece AS nb_piece_offre, offre_emploi.descriptif AS descriptif_offre
            FROM candidature
            JOIN utilisateur ON candidature.id_utilisateur = utilisateur.id_utilisateur
            JOIN offre_emploi ON candidature.id_offre = offre_emploi.id_offre
            JOIN fiche_de_poste ON offre_emploi.fiche = fiche_de_poste.id_fiche
            WHERE fiche_de_poste.id_recruteur = ?
        `;
        db.query(sql, [recruteurId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer toutes les offres d'emploi selon l'ID d'un recruteur
    getOffresByRecruteurId: function(recruteurId, callback) {
        let sql = `
            SELECT offre_emploi.*
            FROM offre_emploi
            JOIN fiche_de_poste ON offre_emploi.fiche = fiche_de_poste.id_fiche
            WHERE fiche_de_poste.id_recruteur = ?
        `;
        db.query(sql, [recruteurId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Filtrer les candidatures
    filterCandidature: function(dateCandidature, nom_utilisateur, prenom_utilisateur, idOffre, callback) {
        let sql = `
        SELECT 
            candidature.*, 
            utilisateur.nom AS nom_utilisateur,
            utilisateur.prenom AS prenom_utilisateur,
            offre_emploi.indication AS indication_offre
        FROM 
            candidature
        JOIN 
            utilisateur ON candidature.id_utilisateur = utilisateur.id_utilisateur
        JOIN
            offre_emploi ON candidature.id_offre = offre_emploi.id_offre
        WHERE 
            (DATE(candidature.date_candidature) = ? OR ? = '')
            AND (utilisateur.nom LIKE ? OR ? = '')
            AND (utilisateur.prenom LIKE ? OR ? = '')
            AND (candidature.id_offre = ? OR ? = '')
        `;

        const params = [
            dateCandidature, dateCandidature,
            `%${nom_utilisateur}%`, nom_utilisateur,
            `%${prenom_utilisateur}%`, prenom_utilisateur,
            idOffre, idOffre
        ];

        db.query(sql, params, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer les candidatures d'un utilisateur spécifique
    getAllByUser: function(userId, callback) {
        db.query(`
            SELECT c.*, o.indication AS indication, o.descriptif AS descriptif 
            FROM candidature c
            JOIN offre_emploi o ON c.id_offre = o.id_offre
            WHERE c.id_utilisateur = ?
        `, [userId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

};
