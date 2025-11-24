
const db = require('./db.js');

module.exports = {
    // Méthode pour récupérer une fiche de poste par son ID
    getById: function(ficheId, callback) {
        db.query("SELECT * FROM fiche_de_poste WHERE id_fiche = ?", ficheId, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour récupérer toutes les fiches de poste
    getAll: function(callback) {
        db.query("SELECT * FROM fiche_de_poste", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    getAllByRecruteurId: function(recruteurId, callback) {
        const sql = `
            SELECT fiche_de_poste.id_fiche as id_fiche, fiche_de_poste.intitule as intitule, fiche_de_poste.statut as statut, fiche_de_poste.responsable as responsable, fiche_de_poste.metier as metier, fiche_de_poste.lieu as lieu, fiche_de_poste.rythme_heure as rythme_heure, fiche_de_poste.rythme_teletravail as rythme_teletravail, fiche_de_poste.organisation as organisation
            FROM fiche_de_poste 
            WHERE fiche_de_poste.id_recruteur = ?
        `;
        db.query(sql, [recruteurId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour créer une nouvelle fiche de poste
    create: function(intitule, statut, responsable, metier, lieu, rythme_heure, rythme_teletravail, organisationId, recruteurId, callback) {
        const sql = `
            INSERT INTO fiche_de_poste (intitule, statut, responsable, metier, lieu, rythme_heure, rythme_teletravail, organisation, id_recruteur)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [intitule, statut, responsable, metier, lieu, rythme_heure, rythme_teletravail, organisationId, recruteurId];

        db.query(sql, params, function(err, result) {
            if (err) {
                console.error('Error executing SQL query:', err);
                return callback(err);
            }

            callback(null, result.insertId);
        });
    },


    // Méthode pour mettre à jour une fiche de poste
    update: function(ficheId, intitule, statut, responsable, type, lieu, rythme_heure, rythme_teletravail, organisationId, callback) {
        let sql = "UPDATE fiche_de_poste SET intitule = ?, statut = ?, responsable = ?, type = ?, lieu = ?, rythme_heure = ?, rythme_teletravail = ?, organisation = ? WHERE id_fiche = ?";
        db.query(sql, [intitule, statut, responsable, type, lieu, rythme_heure, rythme_teletravail, organisationId, ficheId], function(err, result) {
            if (err) return callback(err, null);
            callback(null, results[0]); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour supprimer une fiche de poste par son ID
    deleteById: function(ficheId, callback) {
        let sql = "DELETE FROM fiche_de_poste WHERE id_fiche = ?";
        db.query(sql, ficheId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Méthode pour récupérer toutes les valeurs distinctes de "lieu"
    getAllDistinctLieux: function(callback) {
        let sql = "SELECT DISTINCT lieu FROM fiche_de_poste ORDER BY lieu";
        db.query(sql, function(err, result) {
            if (err) throw err;
            callback(result);
        });
    },

    // Méthode pour récupérer toutes les valeurs distinctes de "lieu" en fonction du recruteur
    getAllDistinctLieuxByRecruteurId: function(recruteurId, callback) {
        const query = 'SELECT DISTINCT lieu FROM fiche_de_poste WHERE id_recruteur = ?';
        db.query(query, [recruteurId], function(err, results) {
            if (err) {
                return callback(err, null);  // Passez l'erreur au callback
            }
            callback(results);  // Passez les résultats au callback
        });
    },

    // Méthode pour récupérer tous les noms des organisations ayant au moins une fiche de poste
    getAllDistinctOrganisation: function(callback) {
        let sql = "SELECT DISTINCT organisation.nom FROM fiche_de_poste JOIN organisation ON fiche_de_poste.organisation = organisation.id_organisation";
        db.query(sql, function(err, result) {
            if (err) throw err;
            callback(result);
        });
    },

    // Méthode pour récupérer tous les métiers
    getAllDistinctMetier: function(callback) {
        const query = 'SELECT DISTINCT m.intitule FROM fiche_de_poste f JOIN metier m ON f.metier = m.id_metier'; 
        db.query(query, function(err, results) {
            if (err) {
                return callback(err, null);
            }
            callback(results);
        });
    },
    
    // Méthode pour récupérer tous les métiers en fonction de l'utilisateur
    getAllDistinctMetierByRecruteur: function(recruteurId, callback) {
        const query = 'SELECT DISTINCT m.intitule FROM fiche_de_poste f JOIN metier m ON f.metier = m.id_metier WHERE f.id_recruteur = ?'; 
        db.query(query, [recruteurId], function(err, results) {
            if (err) {
                return callback(err, null);
            }
            callback(results);
        });
    },

    // Méthode pour récupérer la fiche de poste par l'identifiant de l'offre d'emploi
    getFicheByIdOffreEmploi: function(idOffre, callback) {
        const query = `SELECT * FROM fiche_de_poste WHERE id_fiche = (SELECT fiche FROM offre_emploi WHERE id_offre = ?)`;
        db.query(query, [idOffre], (err, result) => {
            if (err) throw err;
            callback(result[0]); // On suppose qu'il n'y a qu'une seule fiche correspondant à une offre
        });
    }
};
