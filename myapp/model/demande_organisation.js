const db = require('./db.js');

module.exports = {
    getAll: function(callback) {
        db.query("SELECT d.id_demande as id_demande, d.nom AS nom_organisation, d.siren as siren, d.type AS type, d.siege_sociale AS siege_sociale, u.nom AS nom_recruteur, u.prenom AS prenom_recruteur, u.adresseMail AS email_recruteur FROM demande_organisation d JOIN recruteur r ON d.recruteur = r.id_recruteur JOIN utilisateur u ON r.id_recruteur = u.id_utilisateur", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    getById: function(demandeId, callback) {
        db.query("SELECT d.id_demande as id_demande, d.nom AS nom_organisation, d.siren as siren, d.type AS type, d.siege_sociale AS siege_sociale, u.nom AS nom_recruteur, u.prenom AS prenom_recruteur, u.adresseMail AS email_recruteur FROM demande_organisation d JOIN recruteur r ON d.recruteur = r.id_recruteur JOIN utilisateur u ON r.id_recruteur = u.id_utilisateur WHERE d.id_demande = ?", [demandeId], function(err, results) {
            if (err) return callback(err, null);
            callback(null, results[0]);
        });
    },
    
    getByRecruteur: function(recruteurId, callback) {
        db.query("SELECT * FROM demande_organisation WHERE recruteur = ?", recruteurId, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 

    filterDemandeOrganisation: function(nom_organisation, nom_recruteur, type, callback) {
        let sql = `
                SELECT nom_organisation, nom_recruteur, type, siren, siege_sociale, nom_recruteur, prenom_recruteur, email_recruteur, email_recruteur
                FROM (
                    SELECT 
                    d.nom AS nom_organisation, 
                    d.siren AS siren, 
                    d.type AS type, 
                    d.siege_sociale AS siege_sociale, 
                    u.nom AS nom_recruteur, 
                    u.prenom AS prenom_recruteur, 
                    u.adresseMail AS email_recruteur 
                    FROM 
                    demande_organisation d 
                    JOIN recruteur r ON d.recruteur = r.id_recruteur 
                    JOIN utilisateur u ON r.id_recruteur = u.id_utilisateur
                ) AS subquery 
                WHERE 
                    (nom_organisation = ? OR ? = '') 
                    AND (nom_recruteur = ? OR ? = '') 
                    AND (type = ? OR ? = '')
                `;

        
        db.query(sql, [nom_organisation, nom_organisation, nom_recruteur, nom_recruteur, type, type], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 
    
    getAllDemandesRecruteurs: function(callback) { 
        let sql = "SELECT u.nom AS nom, u.prenom AS prenom FROM demande_organisation r JOIN utilisateur u ON r.recruteur = u.id_utilisateur;"; 
        db.query(sql, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 

    // Méthode pour créer une nouvelle organisation
  
    create: function(siren, nom, type, siege_sociale, ajoutId = 1, callback) {
        let sql = "INSERT INTO demande_organisation (siren, nom, type, siege_sociale, recruteur) VALUES (?, ?, ?, ?, ?)";
        db.query(sql, [siren, nom, type, siege_sociale, ajoutId], function(err, result) {
            if (err) throw err;
            callback(result.insertId);
        });
    },

    deleteById: function(demandeId, callback) {
        let sql = "DELETE FROM demande_organisation WHERE id_demande =?";
        db.query(sql, demandeId, function(err, result) {
            if (err) return callback(err); 
            callback(null, result.affectedRows > 0); 
        });
    },

 


    
};
