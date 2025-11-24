const express = require('express');
const router = express.Router();
const userModel = require('../model/utilisateur.js');
const organisationModel = require('../model/organisation.js');
const demandeOrganisationModel = require('../model/demande_organisation.js');
const demandeRecruteurModel = require('../model/demande_recruteurs.js');
const administrateurModel = require('../model/administrateur.js');
const recruteurModel = require('../model/recruteur.js');

const bcrypt = require('bcrypt');
const utilisateur = require('../model/utilisateur.js');


// Middleware to hash password
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
};

// List of all routes

router.get('/users', function (req, res, next) {
    userModel.readall(function(result) {
        res.render('admin_utilisateurs', { users: result, 
            alertMessage:''
        }); 
    });
});

router.get('/organisations', function(req, res, next) {
    organisationModel.getAll(function(orgResult) {
        organisationModel.getRecruteurs(function(recruteursResult) {
            res.render('admin_gestion_organisations', { 
                organisations: orgResult, 
                recruteurs: recruteursResult, 
                alertMessage:'',
            });
        });
    });
});

router.get('/demandesOrganisations', function(req, res, next) {
    demandeOrganisationModel.getAll(function(result) {
        demandeOrganisationModel.getAllDemandesRecruteurs(function(recruteursResult) {
            res.render('admin_organisations', {
                demandes_organisations: result,
                recruteurs: recruteursResult, 
                alertMessage:''
            });
        });    
    }); 
});

router.get('/demandesRecruteurs', function(req, res, next) {
    demandeRecruteurModel.getAll(function(result) {
        organisationModel.getAll(function(organisationsResult) {
            res.render('admin_recruteurs', { 
                demandes_recruteurs: result,
                organisations: organisationsResult, 
                alertMessage:''
            });
        });
    }); 
});

router.post('/filter-users', function (req, res, next) {
    let statut = req.body.statut || '';
    let actif = req.body.actif || '';
    let username = req.body.username || '';

    userModel.filterUser(statut, actif, username, function(result) {
        res.render('admin_utilisateurs', { users: result, 
            alertMessage:''
         });
    });
});

router.post('/filter-organisations', function (req, res, next) {
    let nom = req.body.nom || '';
    let type = req.body.type || '';
    let recruteur = req.body.recruteur || '';

    organisationModel.filterOrganisation(nom, type, recruteur, function(result) {
        organisationModel.getRecruteurs(function(recruteursResult) {
            res.render('admin_gestion_organisations', { 
                organisations: result, 
                recruteurs: recruteursResult,
                alertMessage:''
            });

        });
    });
});

router.post('/filter-demandes-recruteurs', function (req, res, next) {
    let nom_organisation = req.body.nom_organisation || '';
    let nom_recruteur = req.body.nom_recruteur || '';

    demandeRecruteurModel.filterDemandeRecruteur(nom_organisation, nom_recruteur, function(result) {
        organisationModel.getAll(function(organisationsResult) {
            res.render('admin_recruteurs', { 
                demandes_recruteurs: result,
                organisations: organisationsResult,
                alertMessage:''
            });
        });
    }); 
}); 

router.post('/filter-demandes-organisations', function (req, res, next) {
    let nom_organisation = req.body.nom_organisation || '';
    let nom_recruteur = req.body.nom_recruteur || '';
    let type = req.body.type || '';

    demandeOrganisationModel.filterDemandeOrganisation(nom_organisation, nom_recruteur, type, function(result) {
        demandeOrganisationModel.getAllDemandesRecruteurs(function(recruteursResult) {
            res.render('admin_organisations', {
                demandes_organisations: result,
                recruteurs: recruteursResult, 
                alertMessage:''
            });
        }); 
    }); 

}); 

// add organisation
router.post('/add-organisation', function (req, res, next) {
    let siren = req.body.siren;
    let nom = req.body.nom;
    let type = req.body.type;
    let siege_sociale = req.body.siege_sociale;
    let ajout = req.body.ajout;

    organisationModel.create(siren, nom, type, siege_sociale, req.session.userId, function(err, result) {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                organisationModel.getAll(function(result) {
                    organisationModel.getRecruteurs(function(recruteursResult) {
                        res.render('admin_gestion_organisations', { 
                            organisations: result, 
                            recruteurs: recruteursResult,
                            alertMessage: 'duplicate'
                        });
                    });
                });
            } else {
                organisationModel.getAll(function(result) {
                    organisationModel.getRecruteurs(function(recruteursResult) {
                        res.render('admin_gestion_organisations', { 
                            organisations: result, 
                            recruteurs: recruteursResult,
                            alertMessage: 'error'
                        });
                    });
                });
            }
        } else {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'success'
                    });
                });
            });
        }
    });
});

// delete organisation
router.get('/delete-organisation/:id', function (req, res, next) {
    let organisationId = req.params.id;
    console.log(organisationId);

    organisationModel.deleteById(organisationId, function(err, success) {
        if (err) {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'error'
                    });
                });
            });
        } else if (success) {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'deleted'
                    });
                });
            });
        } else {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'not_found'
                    });
                });
            });
        }
    });
});

// accept or deny demande organisation
router.get('/accept-organisation/:id', function (req, res, next) {
    let demandeId = req.params.id;

    demandeOrganisationModel.getById(demandeId, function(err, demande) {
        organisationModel.create(demande.siren, demande.nom_organisation, demande.type, demande.siege_sociale, req.session.userId, function(insertId) {
            if (insertId) {
                demandeOrganisationModel.deleteById(demandeId, function(err, success) {
                    fetchAndRenderWithMessage(res, 'accepted');
                });
            } 
        });
    });
});

function fetchAndRenderWithMessage(res, message) {
    demandeOrganisationModel.getAll(function(result) {
        demandeOrganisationModel.getAllDemandesRecruteurs(function(recruteursResult) {
            if (res.statusCode !== 200) {
                message = 'error';
            }
            res.render('admin_organisations', {
                demandes_organisations: result,
                recruteurs: recruteursResult,
                alertMessage: message
            });
        });
    });
}

router.get('/deny-organisation/:id', function (req, res, next) {
    let demandeId = req.params.id;

    demandeOrganisationModel.deleteById(demandeId, function(err, success) {
        if (err) {
            return res.render('admin_organisations', { 
                alertMessage: 'error'
            });
        }
        demandeOrganisationModel.getAll(function(result) {
            demandeOrganisationModel.getAllDemandesRecruteurs(function(recruteursResult) {
                res.render('admin_organisations', {
                    demandes_organisations: result,
                    recruteurs: recruteursResult,
                    alertMessage: 'denied'
                });
            });
        });
    });
});

// add user 
router.post('/add-user', function (req, res, next) {
    let adresseMail = req.body.adresseMail;
    let nom= req.body.nom;
    let prenom= req.body.prenom;
    let telephone= req.body.telephone;
    let password= req.body.password;

    userModel.create(adresseMail, password, nom, prenom, telephone, function(err, result) {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                userModel.readall(function(result) {
                    res.render('admin_utilisateurs', { users: result, alertMessage: 'duplicate' });
                });
            } else {
                userModel.readall(function(result) {
                    res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
                });
            }
        }
        else {
            userModel.readall(function(result) {
                res.render('admin_utilisateurs', { users: result, alertMessage: 'success' });
            });
        }
    }); 
});

// activate user 
router.get('/activate-user/:id', function (req, res, next) {
    let userId = req.params.id;

    userModel.activate(userId, function(success) {
        if (success) {
            userModel.readall(function(result) {
                res.render('admin_utilisateurs', { users: result, alertMessage: 'activated' });
            });
        } else {
            userModel.readall(function(result) {
                res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
            });
        }
    });
}); 

// deactivate user
router.get('/deactivate-user/:id', function (req, res, next) {
    let userId = req.params.id;

    userModel.deactivate(userId, function(success) {
        if (success) {
            userModel.readall(function(result) {
                res.render('admin_utilisateurs', { users: result, alertMessage: 'deactivated' });
            });
        } else {
            userModel.readall(function(result) {
                res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
            });
        }
    });
});

// set admin 
router.get('/set-admin/:id', function (req, res, next) {
    let userId = req.params.id;

    userModel.setAdmin(userId, function(success) {
        if (success) {
            administrateurModel.create(userId, function(success) {
                if (success) {
                    userModel.readall(function(result) {
                        res.render('admin_utilisateurs', { users: result, alertMessage: 'admin' });
                    });
                } else {
                    userModel.readall(function(result) {
                        res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
                    });
                }
            });
        }
    });
}); 

// get organisation by id
router.get('/get-organisation/:id', function (req, res, next) {
    let organisationId = req.params.id;

    organisationModel.getById(organisationId, function(result) {
        organisationModel.getRecruteurs(function(recruteursResult) {
            res.render('admin_gestion_organisations', { 
                organisations: result, 
                recruteurs: recruteursResult,
                alertMessage: ''
            });
        });
    });
});

// update organisation
router.post('/update-organisation', function (req, res, next) {
    let organisationId = req.body.organisationId;
    let siren = req.body.siren; 
    let nom = req.body.nom;
    let type = req.body.type;
    let siege_sociale = req.body.siege_sociale;
    let ajout = req.body.ajout;

    organisationModel.update(organisationId, siren, nom, type, siege_sociale, req.session.userId, function(success) {
        if (success) {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'updated'
                    });
                });
            });
        } else {
            organisationModel.getAll(function(result) {
                organisationModel.getRecruteurs(function(recruteursResult) {
                    res.render('admin_gestion_organisations', { 
                        organisations: result, 
                        recruteurs: recruteursResult,
                        alertMessage: 'error'
                    });
                });
            });
        }
    });
});

// get user by id
router.get('/get-user/:id', function (req, res, next) {
    let userId = req.params.id;

    userModel.getById(userId, function(result) {
        res.render('admin_utilisateurs', { users: result, alertMessage: '' });
    });
});


// update user
router.post('/update-user', function (req, res, next) {
    let userId = req.body.userId;
    let nom = req.body.nom;
    let prenom = req.body.prenom;
    let telephone = req.body.telephone;
    let password = req.body.password;
    if (password == null || password == "") {
        userModel.update(userId, null, nom, prenom, telephone, function(success) {
            if (success) {
                userModel.readall(function(result) {
                    res.render('admin_utilisateurs', { users: result, alertMessage: 'updated' });
                });
            } else {
                userModel.readall(function(result) {
                    res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
                });
            }
        });
    } else {
        hashPassword(password).then(hashedPassword => {
            userModel.update(userId, hashedPassword, nom, prenom, telephone, function(success) {
                if (success) {
                    userModel.readall(function(result) {
                        res.render('admin_utilisateurs', { users: result, alertMessage: 'updated' });
                    });
                } else {
                    userModel.readall(function(result) {
                        res.render('admin_utilisateurs', { users: result, alertMessage: 'error' });
                    });
                }
            });
        });
    }
});

// accept or deny demande recruteur
// deny demande recruteur
router.get('/deny-recruteur/:id', function (req, res, next) {
    let demandeId = req.params.id;

    demandeRecruteurModel.deleteById(demandeId, function( success) {
            fetchAndRenderRecruteurWithMessage(res, 'denied'); 
    });
});

// accept demande recruteur
router.get('/accept-recruteur/:id', function (req, res, next) {
    let demandeId = req.params.id;
    let admin = req.session.userId;

    demandeRecruteurModel.getById(demandeId, function(err, demande) {
        console.log(demande);
        recruteurModel.create(req.session.userId,demande.id_organisation, demande.id_utilisateur, function(insertId) {
            if (insertId) {
                demandeRecruteurModel.deleteById(demandeId, function(err, success) {
                    fetchAndRenderRecruteurWithMessage(res, 'accepted');
                });
                utilisateur.setRecruteur(demande.id_utilisateur, function(success) {
                    if (success) {
                        console.log('recruteur set');
                    }
                });
            } 
        });
    });
});  

function fetchAndRenderRecruteurWithMessage(res, message) {
    demandeRecruteurModel.getAll(function(result) {
        organisationModel.getAll(function(organisationsResult) {
            if (res.statusCode !== 200) {
                message = 'error';
            }
            res.render('admin_recruteurs', {
                demandes_recruteurs: result,
                organisations: organisationsResult, 
                alertMessage: message
            });
        });
    });
}

module.exports = router;

