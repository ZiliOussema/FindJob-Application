const express = require('express');
const router = express.Router();

const ficheDePosteModel = require('../model/fiche_de_poste.js');
const offreEmploiModel = require('../model/offre_emploi.js')
const candidatureModel = require('../model/candidature.js')
const demandeOrganisationModel = require('../model/demande_organisation.js')
const organisationModel = require('../model/organisation.js')
const demandeRecruteurModel = require('../model/demande_recruteurs.js')
const metierModel = require('../model/metier.js')
const recruteurModel = require('../model/recruteur.js')
const dossierModel = require('../model/dossier.js');

const path = require('path');
const fs = require('fs');
const AdmZip = require('adm-zip');

// Download dossier candidature
router.get('/download/:candidatureId', function(req, res, next) {
    const candidatureId = req.params.candidatureId;

    dossierModel.getPiecesByCandidature(candidatureId, function(pieces) {
        if (pieces.length === 0) {
            return res.status(404).json({ message: 'Aucun document trouvé pour cette candidature.' });
        }

        const fileNames = pieces.map(piece => piece.fichier);
        const zip = new AdmZip();
        let filesAdded = 0;

        fileNames.forEach(fileName => {
            const filePath = path.join(__dirname, './uploads/', fileName);
            if (fs.existsSync(filePath)) {
                zip.addLocalFile(filePath);
                filesAdded++;
            }
        });

        if (filesAdded === 0) {
            return res.status(404).json({ message: 'No valid documents found for this candidature.' });
        }

        const downloadName = `documents_candidature_${candidatureId}.zip`;
        const data = zip.toBuffer();

        res.set('Content-Type', 'application/octet-stream');
        res.set('Content-Disposition', `attachment; filename=${downloadName}`);
        res.set('Content-Length', data.length);
        res.send(data);
    });
});


// Acces recruteur (avec HTML/CSS)
router.get('/', function(req, res, next) {
    res.render('recruteur', { title: 'Accès recruteur' });
});

// Page d'acceuil recruteur
router.get('/accueil', function(req, res, next) {
    res.render('recruteur_accueil', {title: 'Accueil'});
});

// Liste des offres d'un recruteur (avec HTML/CSS)
router.get('/recruteur_gestion_offres', function(req, res, next) {
    const recruteurId = req.session.userId; // !!! A remplacer ceci par l'ID du recruteur connecté !!!

    // Récupérer toutes les offres
    offreEmploiModel.getAll(function(offres) {
        ficheDePosteModel.getAllDistinctLieuxByRecruteurId(recruteurId, function(villes) {
            ficheDePosteModel.getAllDistinctMetierByRecruteur(recruteurId, function(metiers) {
                res.render('recruteur_gestion_offres', { title: 'Accès recruteur', offres: offres, villes: villes, metiers: metiers });
            });
        });
    });
});


// Liste des candidatures et des offres pour un recruteur
router.get('/recruteur_gestion_candidatures', function(req, res, next) {
    const recruteurId = req.session.userId; 

    // Récupérer les candidatures et les offres
    candidatureModel.getCandidaturesByRecruteurId(recruteurId, function(candidatures) {
        candidatureModel.getOffresByRecruteurId(recruteurId, function(offres) {
            res.render('recruteur_gestion_candidatures', { 
                title: 'Accès recruteur', 
                candidatures: candidatures, 
                offres: offres 
            });
        });
    });
});

// Route pour les filtres des candidatures
router.post('/filtrer-candidature', function (req, res, next) {
    const recruteurId = req.session.userId;

    let dateCandidature = req.body.date_candidature || '';
    let nom_utilisateur = req.body.nom_utilisateur || '';
    let prenom_utilisateur = req.body.prenom_utilisateur || '';
    let idOffre = req.body.id_offre || '';

    // Récupérer les candidatures et les offres
    candidatureModel.getCandidaturesByRecruteurId(recruteurId, function(candidatures) {
        candidatureModel.getOffresByRecruteurId(recruteurId, function(offres) {
            candidatureModel.filterCandidature(dateCandidature, nom_utilisateur, prenom_utilisateur, idOffre, function(result) {
                res.render('recruteur_gestion_candidatures', { 
                    title: 'Accès recruteur', 
                    candidatureOld: candidatures, 
                    candidatures: result,
                    offres: offres 
                });
            });
        });
    });
});



// Liste des fiches de poste 
router.get('/fiches_de_poste', function(req, res, next) {
    const recruteurId = req.session.userId;
    console.log('Recruteur ID:', recruteurId);
    ficheDePosteModel.getAllByRecruteurId(recruteurId, function(fiches) {
        res.render('fiches_de_poste', { title: 'Fiches de poste', fiches: fiches });
    });
});

// Route pour afficher le formulaire de création de fiche de poste
router.get('/recruteur_creer_fiche_de_poste', function(req, res, next) {
    metierModel.getAll(function(result) {
        res.render('recruteur_creer_fiche_de_poste', { title: 'Créer une fiche de poste', metiers: result });
    });
});

// Route pour créer une nouvelle fiche de poste
router.post('/recruteur_creer_fiche_de_poste', function(req, res, next) {
    const { intitule, statut, responsable, metier, lieu, rythme_heure, rythme_teletravail } = req.body;
    const recruteurId = req.session.userId;

    if (!intitule || !statut || !responsable || !metier || !lieu || !rythme_heure || !rythme_teletravail) {
        return res.status(400).send('Tous les champs requis doivent être remplis');
    }

    recruteurModel.getById(recruteurId, function(err, recruteur) {
        if (err) {
            console.error('Error fetching recruteur:', err);
            return next(err);
        }

        if (recruteur.length === 0) {
            return res.status(404).send('Recruteur non trouvé');
        }

        const organisationId = recruteur[0].organisation;
        console.log('Organisation ID:', organisationId);

        ficheDePosteModel.create(intitule, statut, responsable, metier, lieu, rythme_heure, rythme_teletravail, organisationId, recruteurId, function(err, insertId) {
            if (err) {
                console.error('Error creating fiche de poste:', err);
                return next(err);
            }

            if (insertId) {
                res.redirect('/recruteur/fiches_de_poste');
            } else {
                res.status(500).send("Erreur lors de la création de la fiche de poste");
            }
        });
    });
});


// Route pour créer une nouvelle organisation
router.post('/creer_organisation', function(req, res, next) {
    const { siren, nomOrga, typeOrga, siegeSocial } = req.body;
     const ajoutId = req.session.userId; 
    demandeOrganisationModel.create(siren, nomOrga, typeOrga, siegeSocial, ajoutId, function(insertId) {
        if (insertId) {
            res.redirect('/recruteur'); 
        } else {
            res.status(500).send("Erreur lors de la création de l'organisation");
        }
    });
});

// Route pour rejoindre une organisation
router.post('/demande_organisation', function(req, res, next) {
    const nomOrga = req.body.nomOrga; // Récupérer le nom de l'organisation depuis le formulaire

    // Vérifier si l'organisation existe déjà dans la base de données
    organisationModel.getByName(nomOrga, function(err, organisation) {
        if (err) {
            // Gérer l'erreur
            res.status(500).send("Une erreur s'est produite lors de la recherche de l'organisation");
            return;
        }

       if (organisation) {
            // Si l'organisation existe bien
            const userId = req.session.userId; // !!! A modifier après authentification !!!
        
            // Créer la demande de recruteur
            demandeRecruteurModel.create(organisation.id_organisation, userId, function(insertId) {
                if (insertId) {
                    res.render('recruteur', { success: "Demande envoyée avec succès !" });
                } else {
                    res.status(500).send("Erreur lors de la création de la demande de recruteur");
                }
            });
        } else {
            // Si l'organisation n'existe pas
            res.render('recruteur', { success: "Cette organisation n'existe pas." });
        }
    });
});


// Ajout d'une offre d'emploi
router.get('/recruteur_ajouter_offre', function(req, res, next) {
    const recruteurId = req.session.userId; // !!! À remplacer par l'ID du recruteur connecté !!!

    offreEmploiModel.getFichesByRecruteurId(recruteurId, function(fiches) {
        res.render('recruteur_ajouter_offre', { title: 'Ajouter une offre', fiches: fiches });
    });
});

// Ajout d'une offre d'emploi, formulaire
router.post('/recruteur_ajouter_offre_submit', function(req, res, next) {
    const { etat, dateVal: date_validation, indication, nbPiece: nb_piece, fiche: fiche, descriptif } = req.body;

    // Vérifier si toutes les valeurs sont présentes
    if (!etat || !date_validation || !indication || !nb_piece || !fiche) {
        return res.status(400).send('Tous les champs requis doivent être remplis');
    }

    offreEmploiModel.create(etat, date_validation, indication, nb_piece, fiche, descriptif, function(insertId) {
        if (insertId) {
            res.redirect('/recruteur/recruteur_gestion_offres');
        } else {
            res.status(500).send("Erreur lors de la création de l'offre d'emploi");
        }
    });
});

// Route pour les filtres des offres
router.post('/filtrer-offre', function (req, res, next) {
    let recruteurId = req.session.userId; 
    let indication = req.body.indication || '';
    let ville = req.body.ville || '';
    let teletravail = req.body.teletravail || '';
    let metier = req.body.metier || '';

    offreEmploiModel.filterOffre(recruteurId, indication, ville, metier, teletravail, function(err, result) {
        if (err) return next(err);
        ficheDePosteModel.getAllDistinctLieuxByRecruteurId(recruteurId, function(err, villes) {
            if (err) return next(err);
            ficheDePosteModel.getAllDistinctMetierByRecruteur(recruteurId, function(err, metiers) {
                if (err) return next(err);
                res.render('recruteur_gestion_offres', { 
                    offres: result || [], // Ensure offres is always an array
                    alertMessage: '',
                    title: "Offres filtrées",
                    villes: villes || [], // Ensure villes is always an array
                    metiers: metiers || [], // Ensure metiers is always an array
                    indication: indication
                });
            });
        });
    });
});


// Route pour supprimer une offre
router.post('/supprimer-offre', function(req, res, next) {
    var offreId = req.body.offreId;
    offreEmploiModel.deleteById(offreId, function(success) {
        if (success) {
            res.redirect('/recruteur/recruteur_gestion_offres');
        } else {
            console.log("La suppression de l'offre a échoué.");
        }
    });
});

// Route pour afficher les détails de la fiche de poste d'une offre d'emploi
router.post('/fiche-de-poste', function(req, res, next) {
    var offreId = req.body.offreId;
    offreEmploiModel.getFicheByIdOffre(offreId, function(err, ficheDePoste) {
        if (err) {
            console.log("Echec : Impossible de trouver la fiche de poste.", err);
            return res.status(500).send("Erreur lors de la récupération de la fiche de poste.");
        }
        console.log("Fiche trouvée !", ficheDePoste);
        res.render('recruteur_fiche_de_poste', {fiche : ficheDePoste})
    });
});


router.post('/modifier_offre', function(req, res, next) {
    const offreId = req.body.offreId; // Utilisez req.body au lieu de req.query pour récupérer l'ID de l'offre

    // Récupérer les détails de l'offre à partir de son ID
    offreEmploiModel.getById(offreId, function(err, offre) {
        if (err || !offre) {
            console.log("Erreur lors de la récupération de l'offre pour modification.", err);
            return res.status(500).send("Erreur lors de la récupération de l'offre.");
        }

        // Récupérer les fiches disponibles pour le recruteur
        const recruteurId = req.session.userId; // Remplacer par l'ID du recruteur connecté
        offreEmploiModel.getFichesByRecruteurId(recruteurId, function(fiches) {
            res.render('recruteur_modifier_offre', { title: 'Modifier Offre', offre: offre, fiches: fiches });
        });
    });
});


// Route pour traiter la mise à jour d'une offre
router.post('/modifier_offre_submit', function(req, res, next) {
    const { offreId, etat, dateVal: date_validation, indication, nbPiece: nb_piece, fiche, descriptif } = req.body;

    // Vérifier si toutes les valeurs sont présentes
    if (!offreId || !etat || !date_validation || !indication || !nb_piece || !fiche || !descriptif) {
        return res.status(400).send('Tous les champs requis doivent être remplis');
    }

    offreEmploiModel.update(offreId, etat, date_validation, indication, nb_piece, descriptif, fiche, function(success) {
        if (success) {
            res.redirect('/recruteur/recruteur_gestion_offres');
        } else {
            res.status(500).send("Erreur lors de la mise à jour de l'offre d'emploi");
        }
    });
});



module.exports = router;