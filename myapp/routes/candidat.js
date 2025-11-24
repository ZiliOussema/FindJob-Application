const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const offreModel = require('../model/offre_emploi.js');
const candidatureModel = require('../model/candidature.js');
const ficheDePosteModel = require('../model/fiche_de_poste.js');
const pieceModel = require('../model/piece.js');
const dossierModel = require('../model/dossier.js');




// Helper function to check and create directory
const ensureDirExists = (dir) => {
    if (!fs.existsSync(dir)) {
        console.log(`Creating directory: ${dir}`);
        fs.mkdirSync(dir, { recursive: true });
    } else {
        console.log(`Directory already exists: ${dir}`);
    }
};

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, 'uploads');
        ensureDirExists(uploadDir);
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        console.log('Received file:', file);
        const filename = file.originalname;
        console.log(`Saving file as: ${filename}`);
        cb(null, filename);
    }
});
const upload = multer({ storage: storage });


// Serve static files from the "uploads" directory
router.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Route for submitting a candidature with multiple documents
router.post('/espace_candidat/candidater', upload.array('pieces'), function(req, res, next) {
    const idOffre = req.body.id_offre;
    console.log('id_offre:', idOffre);
    const dateCandidature = new Date();
    const idUtilisateur = req.session.userId; // Ensure the user is logged in and this value is set

    if (!idOffre) {
        return res.status(400).send('id_offre is required');
    }

    // Insert a new candidature
    candidatureModel.insert(dateCandidature, idOffre, idUtilisateur, function(insertId) {
        
        const files = req.files;

        if (files && files.length > 0) {
            files.forEach(file => {
                pieceModel.create(file.filename, function(pieceId) {
                    dossierModel.insert(insertId, pieceId, function() {
                        // All files processed
                    });
                });
            });
        }

        // Set success flash message
        req.flash('success_msg', 'Candidature envoyée avec succès');

        // Redirect to espace_candidat with success message
        res.redirect('/candidat/espace_candidat');
    });
});

// Liste des offres d'emploi : Page d'accueil candidat
router.get('/espace_candidat', function(req, res, next) {
    const userId = req.session.userId;
    if (!userId) {
        return res.status(401).send('User not logged in');
    }

    offreModel.getAllExceptUserCandidatures(userId, function(offres) {
        ficheDePosteModel.getAllDistinctLieux(function(villes) {
            ficheDePosteModel.getAllDistinctOrganisation(function(organisations) {
                ficheDePosteModel.getAllDistinctMetier(function(metiers) {
                    res.render('espace_candidat', { 
                        title: 'Espace Candidat',
                        offres: offres,
                        villes: villes,
                        organisations: organisations,
                        metiers: metiers, 
                        statut : req.session.statut, 
                        success_msg : req.flash('success_msg'), 
                    });
                });
            });
        });
    });
});

// Route pour afficher la fiche de poste
router.post('/fiche_de_poste', function(req, res, next) {
    const idOffre = req.body.id_offre;
    ficheDePosteModel.getFicheByIdOffreEmploi(idOffre, function(fiche) {
        res.render('candidat_fiche_de_poste', { title: 'Fiche de poste', fiche: fiche, statut : req.session.statut });
    });
});



// Liste des candidatures de l'utilisateur connecté
router.get('/candidatures', function (req, res, next) {
    const userId = req.session.userId;
    if (!userId) {
        return res.status(401).send('User not logged in');
    }

    candidatureModel.getAllByUser(userId, function(candidatures) {
        ficheDePosteModel.getAllDistinctLieux(function(villes) {
            ficheDePosteModel.getAllDistinctOrganisation(function(organisations) {
                ficheDePosteModel.getAllDistinctMetier(function(metiers) {
                    res.render('candidat_candidatures', { 
                        title: 'Espace Candidat',
                        candidatures: candidatures,
                        villes: villes,
                        organisations: organisations,
                        metiers: metiers, 
                        statut : req.session.statut, 
                        success_msg : req.flash('success_msg'), 
                    });
                });
            });
        });
    });
});

// Route pour les filtres des offres pour les candidats
router.post('/filter-offre', function (req, res, next) {
    const organisationId = req.body.organisation || '';
    const indication = req.body.search || '';
    const ville = req.body.ville || '';
    const teletravail = req.body.teletravail || '';
    const metier = req.body.metier || '';
    const userId = req.session.userId;

    console.log('Organisation ID:', organisationId);
    console.log('Indication:', indication);
    console.log('Ville:', ville);
    console.log('Télétravail:', teletravail);
    console.log('Métier:', metier);
    console.log('User ID:', userId);

    if (!userId) {
        return res.status(401).send('User not logged in');
    }

    // Filtrer les offres
    offreModel.filterOffreWithOrganisation(organisationId, indication, ville, metier, teletravail, function(result) {
        // Obtenir les données pour les listes déroulantes
        ficheDePosteModel.getAllDistinctLieux(function(villes) {
            ficheDePosteModel.getAllDistinctOrganisation(function(organisations) {
                ficheDePosteModel.getAllDistinctMetier(function(metiers) {
                    res.render('espace_candidat', {
                        title: 'Offres filtrées',
                        offres: result,
                        villes: villes,
                        organisations: organisations,
                        metiers: metiers,
                        indication: indication,
                        statut: req.session.statut,
                        success_msg: '',
                    });
                });
            });
        });
    });
});

// Route pour les filtres des offres pour les candidatures d'un candidat
router.post('/candidatures/filter-offre', function (req, res, next) {
    const organisationId = req.body.organisation || '';
    const indication = req.body.search || '';
    const ville = req.body.ville || '';
    const teletravail = req.body.teletravail || '';
    const metier = req.body.metier || '';
    const userId = req.session.userId;

    if (!userId) {
        return res.status(401).send('User not logged in');
    }

    // Filtrer les offres
    offreModel.filterOffreCandidatures(organisationId, indication, ville, metier, teletravail, userId, function(candidatures) {
        console.log('Candidatures Date:', candidatures);
        // Obtenir les données pour les listes déroulantes
        ficheDePosteModel.getAllDistinctLieux(function(villes) {
            ficheDePosteModel.getAllDistinctOrganisation(function(organisations) {
                ficheDePosteModel.getAllDistinctMetier(function(metiers) {
                    res.render('candidat_candidatures', {
                        title: 'Offres filtrées',
                        candidatures: candidatures,
                        villes: villes,
                        organisations: organisations,
                        metiers: metiers,
                        indication: indication,
                        statut: req.session.statut,
                        success_msg: '',
                    });
                });
            });
        });
    });
});


// delete candidature
router.get('/supprimer-candidature/:id', function(req, res, next) {
    const candidatureId = req.params.id;
    candidatureModel.delete(candidatureId, function(result) {
        res.redirect('/candidat/candidatures');
    });
});

  
module.exports = router;  