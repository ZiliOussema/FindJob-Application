const db = require('./db.js');
const { getAllDistinctLieux } = require('./fiche_de_poste.js');
const organisationModel = require('./organisation.js');

module.exports = {
    // Méthode pour récupérer une offre d'emploi par son ID
    getById: function(offreId, callback) {
        db.query("SELECT * FROM offre_emploi WHERE id_offre = ?", [offreId], function(err, results) {
            if (err) {
                return callback(err, null);
            }
            callback(null, results[0]);
        });
    },


    // Méthode pour récupérer toutes les offres d'emploi
    getAll: function(callback) {
        db.query("SELECT * FROM offre_emploi", function(err, results) {
            callback(results);
        });
    },

    // Méthode pour récupérer toutes les offres d'emploi auxquelles l'utilisateur n'a pas postulé
    getAllExceptUserCandidatures: function(userId, callback) {
        const sql = `
            SELECT * FROM offre_emploi oe
            WHERE oe.id_offre NOT IN (
                SELECT c.id_offre FROM candidature c WHERE c.id_utilisateur = ? 
            ) and oe.etat = 'publiee'; 
        `;
        db.query(sql, [userId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    // Méthode pour créer une nouvelle offre d'emploi
    create: function(etat, date_validation, indication, nb_piece, ficheId, descriptif, callback) {
        let sql = "INSERT INTO offre_emploi (etat, date_validation, indication, nb_piece, fiche, descriptif) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(sql, [etat, date_validation, indication, nb_piece, ficheId, descriptif], function(err, result) {
            if (err) throw err;
            callback(result.insertId);
        });
    },

    // Méthode pour mettre à jour une offre d'emploi
    update: function(offreId, etat, date_validation, indication, nb_piece, descriptif, ficheId, callback) {
        let sql = "UPDATE offre_emploi SET etat = ?, date_validation = ?, indication = ?, nb_piece = ?, descriptif = ?, fiche = ? WHERE id_offre = ?";
        db.query(sql, [etat, date_validation, indication, nb_piece, descriptif, ficheId, offreId], function(err, result) {
            if (err) throw err;
            if (typeof callback === 'function') {
                callback(result.affectedRows > 0); // Returns true if at least one row was affected
            } else {
                console.error("Callback is not a function");
            }
        });
    },
    

    // Méthode pour supprimer une offre d'emploi par son ID
    deleteById: function(offreId, callback) {
        let sql = "DELETE FROM offre_emploi WHERE id_offre = ?";
        db.query(sql, offreId, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0); // Renvoie true si au moins une ligne a été affectée
        });
    },

    // Récupérer les intitule et id des fiches de poste créées par un recruteur
    getFichesByRecruteurId: function(recruteurId, callback) {
        let sql = `
            SELECT fiche_de_poste.id_fiche, fiche_de_poste.intitule 
            FROM fiche_de_poste 
            WHERE fiche_de_poste.id_recruteur = ?
        `;
        db.query(sql, [recruteurId], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    filterOffre: function(recruteurId, indication, ville, metier, teletravail, callback) {
        let sql = `
        SELECT 
            offre_emploi.*, 
            offre_emploi.indication, 
            fiche_de_poste.lieu, 
            metier.intitule AS metier, 
            fiche_de_poste.rythme_teletravail
        FROM 
            offre_emploi
        JOIN 
            fiche_de_poste ON offre_emploi.fiche = fiche_de_poste.id_fiche
        JOIN
            metier ON fiche_de_poste.metier = metier.id_metier
        WHERE 
            (fiche_de_poste.id_recruteur = ? OR ? = '')
            AND (offre_emploi.indication LIKE ? OR ? = '')
            AND (fiche_de_poste.lieu = ? OR ? = '')
            AND (metier.intitule = ? OR ? = '')
            AND (fiche_de_poste.rythme_teletravail = ? OR ? = '')
        `;
       
        const params = [
            recruteurId, recruteurId, 
            indication, indication,
            ville, ville, 
            metier, metier, 
            teletravail, teletravail
        ];
        console.log(params);
        
        db.query(sql, params, function(err, results) {
            if (err) return callback(err); // Pass error to callback
            callback(null, results); // Pass results with no error
        });
    },

    // Méthode pour récupérer une fiche de poste par l'ID de l'offre
    getFicheByIdOffre: function(offreId, callback) {
        const sql = `
            SELECT *
            FROM fiche_de_poste
            WHERE id_fiche = (
                SELECT fiche
                FROM offre_emploi
                WHERE id_offre = ?
            )
        `;
        db.query(sql, offreId, function(err, results) {
            if (err) {
                return callback(err, null);
            }
            callback(null, results[0]);
        });
    },

    // Méthode de filtrage des offres prenant en compte l'organisation
    filterOffreWithOrganisation: function(organisationName, indication, ville, metier, teletravail, callback) {
        let sql = `
        SELECT 
            oe.*, 
            oe.indication, 
            fdp.lieu, 
            m.intitule AS metier, 
            fdp.rythme_teletravail
        FROM 
            offre_emploi oe
        JOIN 
            fiche_de_poste fdp ON oe.fiche = fdp.id_fiche
        JOIN
            metier m ON fdp.metier = m.id_metier
        JOIN
            recruteur r ON fdp.id_recruteur = r.id_recruteur
        JOIN
            organisation o ON r.organisation = o.id_organisation
        WHERE 
            (o.nom = ? OR ? = '')
            AND (oe.indication LIKE ? OR ? = '')
            AND (fdp.lieu = ? OR ? = '')
            AND (m.intitule = ? OR ? = '')
            AND (fdp.rythme_teletravail = ? OR ? = '')
        `;
    
        const params = [
            organisationName, organisationName,
            `%${indication}%`, indication,
            ville, ville, 
            metier, metier, 
            teletravail, teletravail
        ];
    
        console.log(params);
    
        db.query(sql, params, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },  
    
    // Méthode de filtrage des offres prenant en compte l'organisation
    filterOffreCandidatures: function(organisationName, indication, ville, metier, teletravail, userId, callback) {
        let sql = `
        SELECT 
            oe.*, 
            oe.indication, 
            fdp.lieu, 
            m.intitule AS metier, 
            fdp.rythme_teletravail,
            c.date_candidature 
        FROM 
            offre_emploi oe
        JOIN 
            fiche_de_poste fdp ON oe.fiche = fdp.id_fiche
        JOIN
            metier m ON fdp.metier = m.id_metier
        JOIN
            recruteur r ON fdp.id_recruteur = r.id_recruteur
        JOIN
            organisation o ON r.organisation = o.id_organisation
        JOIN
            candidature c ON oe.id_offre = c.id_offre 
        WHERE 
            (o.nom = ? OR ? = '')
            AND (oe.indication LIKE ? OR ? = '')
            AND (fdp.lieu = ? OR ? = '')
            AND (m.intitule = ? OR ? = '')
            AND (fdp.rythme_teletravail = ? OR ? = '')
            AND c.id_utilisateur = ? 
        `;
    
        const params = [
            organisationName, organisationName,
            `%${indication}%`, indication,
            ville, ville, 
            metier, metier, 
            teletravail, teletravail,
            userId
        ];
    
        console.log(params);
    
        db.query(sql, params, function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },    
};    