const express = require('express');
const bcrypt = require('bcrypt');
const session = require('../session'); // Ensure the correct path
const flash = require('connect-flash');
const router = express.Router();
const userModel = require('../model/utilisateur.js');

// Middleware to hash password
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

router.get('/', (req, res) => {
  res.render('accueil', { title: 'Find job' });
});

router.get('/connexion', (req, res) => {
  const alertMessage = req.flash('alertMessage');
  res.render('connexion', { alertMessage });
});

router.post('/inscription', async (req, res, next) => {
  const { email, password, nom, prenom, telephone } = req.body;
  try {
    const hashedPassword = await hashPassword(password);
    userModel.create(email, hashedPassword, nom, prenom, telephone, (err, userId) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          req.flash('alertMessage', 'duplicate');
        } else {
          req.flash('alertMessage', 'error');
        }
      } else {
        req.flash('alertMessage', 'created');
      }
      res.redirect('/connexion');
    });
  } catch (err) {
    next(err);
  }
});

// User authentication
router.post('/connexion', (req, res, next) => {
  const { email, password } = req.body;
  userModel.findByEmail(email, async (err, user) => {
    if (err || !user) {
      req.flash('alertMessage', 'invalid');
      return res.redirect('/connexion');
    }
    try {
      const isMatch = await bcrypt.compare(password, user.pwd);
      if (isMatch) {
        session.createSession(req.session, user.id_utilisateur, user.nom, user.prenom, user.adresseMail, user.statut,user.telephone,user.actif);

        if (user.statut === 'administrateur') {
          return res.redirect('/admin/users');
        } else if (user.statut === 'recruteur') {
          return res.redirect('/recruteur/accueil');
        } else if (user.statut === 'candidat') {
          return res.redirect('/candidat/espace_candidat');
        } else {
          req.flash('alertMessage', 'invalid');
          return res.redirect('/connexion');
        }
      } else {
        req.flash('alertMessage', 'invalid');
        return res.redirect('/connexion');
      }
    } catch (err) {
      next(err);
    }
  });
});



// Deconnexion 
router.get('/deconnexion', (req, res) => {
  session.deleteSession(req.session);
  res.redirect('/');
});

// Parametres
router.get('/parametres', function(req, res, next) {
  const successMessage = req.flash('success');
  const errorMessage = req.flash('error');
  const alertMessage = successMessage.length > 0 ? successMessage : errorMessage;

  res.render('utilisateur_parametres', {
    title: "Paramètres",
    session: req.session,
    alertMessage: alertMessage.length > 0 ? alertMessage[0] : null
  });
});



// Update user
router.post('/parametres', async function(req, res, next) {
  let userId = req.session.userId;
  let nom = req.body.nom;
  let prenom = req.body.prenom;
  let telephone = req.body.telephone;
  let password = req.body.password;

  try {
      
      let hashedPassword = req.session.password; 
      if (password) {
          hashedPassword = await hashPassword(password);
      }

      userModel.update(userId, hashedPassword, nom, prenom, telephone, function(success) {
          if (success) {
            
              req.session.nom = nom;
              req.session.prenom = prenom;
              req.session.telephone = telephone;

              req.flash('success', 'User updated successfully');
              res.redirect('/parametres');
          } else {
              req.flash('error', 'Erreur lors de la mise à jour du profil');
              res.redirect('/parametres');
          }
      });
  } catch (error) {
      console.error('Error hashing password:', error);
      req.flash('error', 'Internal server error');
      res.redirect('/parametres');
  }
});





module.exports = router;
