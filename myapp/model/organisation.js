const db = require('./db.js');

module.exports = {
    // Méthode pour récupérer une organisation par son ID
    getById: function(organisationId, callback) {
        db.query("SELECT * FROM organisation WHERE id_organisation = ?", organisationId, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer toutes les organisations
    getAll: function(callback) {
        db.query("SELECT * FROM organisation", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer une organisation par son nom
    getByName: function(nomOrga, callback) {
        db.query("SELECT * FROM organisation WHERE nom = ?", nomOrga, function(err, results) {
            if (err) {
                callback(err, null);
                return;
            }
            if (results.length > 0) {
                console.log(results[0]);
                callback(null, results[0]);
            } else {
                callback(null, null);
            }
        });
    },

    // Méthode pour créer une nouvelle organisation
    create: function(siren, nom, type, siege_sociale, ajoutId, callback) {
        let sql = "INSERT INTO organisation (siren, nom, type, siege_sociale, ajout) VALUES (?, ?, ?, ?, ?)";
        db.query(sql, [siren, nom, type, siege_sociale, ajoutId], function(err, result) {
            callback( result.insertId);  
        });
    },
    

    // Méthode pour mettre à jour une organisation
    update: function(organisationId, siren, nom, type, siege_sociale, ajoutId, callback) {
        let sql = "UPDATE organisation SET siren = ?, nom = ?, type = ?, siege_sociale = ?, ajout = ? WHERE id_organisation = ?";
        db.query(sql, [siren, nom, type, siege_sociale, ajoutId, organisationId], function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

   // Method to delete an organization by its ID
    deleteById: function(organisationId, callback) {
            let sql = "DELETE FROM organisation WHERE id_organisation = ?";
            db.query(sql, [organisationId], function(err, result) {
                if (err) return callback(err); 
                callback(null, result.affectedRows > 0); 
            });
    },

    getSiege: function(id_organisation, callback) {
        db.query("SELECT siege_sociale FROM organisation WHERE id_organisation = ?", id_organisation, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }, 

    getRecruteurs: function(callback) {
        let sql = "SELECT u.id_utilisateur As id_recruteur , u.nom AS nom_recruteur, u.prenom AS prenom_recruteur, u.adresseMail AS email_recruteur FROM organisation o JOIN recruteur r ON o.ajout = r.id_recruteur JOIN utilisateur u ON r.id_recruteur = u.id_utilisateur";
        db.query(sql, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    filterOrganisation : function(nom, type, recruteur, callback) {
        let sql = "SELECT * FROM organisation WHERE (nom = ? OR ? = '') AND (type = ? OR ? = '') AND (ajout = ? OR ? = ''); ";
        db.query(sql, [nom, nom, type, type, recruteur, recruteur], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },


    filterOffre: function(recruteurId, ville, type, teletravail, organisationId, callback) {
        let sql = `
            SELECT offre_emploi.*, fiche_de_poste.lieu, fiche_de_poste.type, fiche_de_poste.rythme_teletravail
            FROM offre_emploi
            JOIN fiche_de_poste ON offre_emploi.fiche = fiche_de_poste.id_fiche
            WHERE 
                (fiche_de_poste.id_recruteur = ? OR ? = '')
                AND (fiche_de_poste.lieu = ? OR ? = '')
                AND (fiche_de_poste.type = ? OR ? = '')
                AND (fiche_de_poste.rythme_teletravail = ? OR ? = '')
                AND (fiche_de_poste.organisation = ? OR ? = '')
        `;

        db.query(sql, [
            recruteurId, recruteurId, 
            ville, ville, 
            type, type, 
            teletravail, teletravail, 
            organisationId, organisationId
        ], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    }

};
