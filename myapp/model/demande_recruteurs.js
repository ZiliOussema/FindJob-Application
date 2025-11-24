
const db = require('./db.js');


module.exports = {
    getAll: function(callback) {
        db.query("SELECT dr.id_demande as id_demande, o.nom AS nom_organisation, u.nom AS nom_utilisateur, u.id_utilisateur as id_recruteur, u.prenom AS prenom_utilisateur, u.adresseMail AS email_utilisateur, u.telephone AS telephone_utilisateur FROM demande_recruteur dr JOIN organisation o ON dr.id_organisation = o.id_organisation JOIN utilisateur u ON dr.id_utilisateur = u.id_utilisateur", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 

    filterDemandeRecruteur: function(nom_organisation, nom_utilisateur, callback) {
        db.query("SELECT nom_organisation, nom_utilisateur, prenom_utilisateur, email_utilisateur, telephone_utilisateur FROM ( SELECT o.nom AS nom_organisation, u.nom AS nom_utilisateur, u.prenom AS prenom_utilisateur, u.adresseMail AS email_utilisateur, u.telephone AS telephone_utilisateur FROM demande_recruteur dr JOIN organisation o ON dr.id_organisation = o.id_organisation JOIN utilisateur u ON dr.id_utilisateur = u.id_utilisateur ) AS subquery WHERE (nom_organisation = ? OR ? = '') AND (nom_utilisateur = ? OR ? = '')", [nom_organisation, nom_organisation, nom_utilisateur, nom_utilisateur], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer l'ID de l'organisation par son nom
    getOrganisationIdByName: function(nom, callback) {
        db.query("SELECT id_organisation FROM organisation WHERE nom = ?", [nom], function(err, results) {
            if (err) throw err;
            if (results.length > 0) {
                callback(results[0].id_organisation);
            } else {
                callback(null); // Aucun résultat trouvé
            }
        });
    },
    
    // Méthode pour ajouter une demande de recruteur
    create: function(id_organisation, id_utilisateur, callback) {
        const sql = "INSERT INTO demande_recruteur (id_organisation, id_utilisateur) VALUES (?, ?)";
        db.query(sql, [id_organisation, id_utilisateur], function(err, result) {
            if (err) throw err;
            callback(result.insertId);
        });
    }, 

    deleteById: function(demandeId, callback) {
        let sql = "DELETE FROM demande_recruteur WHERE id_demande = ?";
        db.query(sql, [demandeId], function(err, result) {
            if (err) {
                console.error('Error executing delete query:', err);
                return callback(err, false);
            }
            callback(null, result.affectedRows > 0);
        });
    }, 
    
    getById: function(demandeId, callback) {
        let sql = "SELECT dr.id_demande as id_demande , o.id_organisation as id_organisation ,  o.nom AS nom_organisation, u.nom AS nom_utilisateur, u.id_utilisateur as id_utilisateur, u.prenom AS prenom_utilisateur, u.adresseMail AS email_utilisateur, u.telephone AS telephone_utilisateur FROM demande_recruteur dr JOIN organisation o ON dr.id_organisation = o.id_organisation JOIN utilisateur u ON dr.id_utilisateur = u.id_utilisateur WHERE dr.id_demande = ?";
        db.query(sql, demandeId, function(err, results) {
            if (err) return callback(err, null);
            callback(null, results[0]);
        
        });
    },

  
};
