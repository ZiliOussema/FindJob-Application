const db = require('./db.js');

module.exports = {
    readall: function(callback) {
        db.query("SELECT * FROM utilisateur ORDER BY prenom,nom", function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    filterUser : function(statut, actif,username,callback) {

        let sql = "SELECT * FROM utilisateur  WHERE (statut = ? OR ? ='' ) AND (actif = ? OR ? = '') AND (nom = ? OR ? = ''); ";
        db.query(sql, [statut,statut, actif,  actif, username, username], function(err, results) {
            if (err) throw err;
            callback(results);
        });
    },
    create : function(email, password, nom, prenom, telephone,  callback) {
        let sql = "INSERT INTO utilisateur (adresseMail, pwd, nom, prenom, telephone, statut) VALUES (?, ?, ?, ?, ?,'candidat')";
        db.query(sql, [email, password, nom, prenom, telephone], function(err, result) {
            if (err) return callback(err);  
            callback(null, result.insertId);  
        });
    },

    activate : function(id, callback) {
        let sql = "UPDATE utilisateur SET actif = 1 WHERE id_utilisateur = ?";
        db.query(sql, id, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },  

    deactivate : function(id, callback) {
        let sql = "UPDATE utilisateur SET actif = 0 WHERE id_utilisateur = ?";
        db.query(sql, id, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },


    setAdmin : function(id_utilisateur, callback) {
        let sql = "UPDATE utilisateur SET statut = 'administrateur' WHERE id_utilisateur = ?";
        db.query(sql, id_utilisateur, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    }, 

    setRecruteur : function(id_utilisateur, callback) {
        let sql = "UPDATE utilisateur SET statut = 'recruteur' WHERE id_utilisateur = ?";
        db.query(sql, id_utilisateur, function(err, result) {
            if (err) throw err;
            callback(result.affectedRows > 0);
        });
    },
    

    isActive : function(email, callback) {
        let sql = "SELECT actif FROM utilisateur WHERE adresseMail = ?";
        db.query(sql, email, function(err, result) {
            if (err) throw err;
            callback(result[0].actif);
        });
    },

    getById : function(id, callback) {
        let sql = "SELECT * FROM utilisateur WHERE id_utilisateur = ?";
        db.query(sql, id, function(err, result) {
            if (err) return callback(err, null);
            callback(null, results[0]);
            console.log(results[0]);
        });
    },

    update : function(id, password, nom, prenom, telephone, callback) {
        if(password == null || password == ""){
            let sql = "UPDATE utilisateur SET nom = ?, prenom = ?, telephone = ? WHERE id_utilisateur = ?";
            
            db.query(sql, [nom, prenom, telephone, id], function(err, result) {
                console.log(result);
                if (err) throw err;
                callback(result.affectedRows > 0);
            });
        }
        else 
        {   let sql = "UPDATE utilisateur SET  pwd = ?, nom = ?, prenom = ?, telephone = ? WHERE id_utilisateur = ?";
            db.query(sql, [password, nom, prenom, telephone, id], function(err, result) {
                if (err) throw err;
                callback(result.affectedRows > 0);
            });
        }
    }, 

    findByEmail: function(email, callback) {
        let sql = "SELECT * FROM utilisateur WHERE adresseMail = ?";
        db.query(sql, [email], function(err, results) {
            if (err) return callback(err);
            if (results.length === 0) return callback(null, null);
            callback(null, results[0]);
        });
    },


};
