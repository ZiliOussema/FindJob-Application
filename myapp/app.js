var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('./session');
var flash = require('connect-flash');

var indexRouter = require('./routes/index');
var candidatRouter = require('./routes/candidat');
var recruteurRouter = require('./routes/recruteur');
var adminRouter = require('./routes/admin');

var app = express();

// Initialize session
session.init(app);

// Initialize flash messages
app.use(flash());

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Function to check if a path matches any path in a list, accounting for dynamic segments
const pathMatches = (path, pathList) => {
  return pathList.some(pattern => {
    const regex = new RegExp(`^${pattern.replace(/:\w+/g, '\\w+')}$`);
    return regex.test(path);
  });
};

// Middleware for authorization and redirection
app.all("*", function (req, res, next) {

  const nonSecurePaths = ["/", "/inscription", "/connexion"];

  // Liste des chemins d'administration
  const adminPaths = [
    "/admin/users",
    "/admin/organisations",
    "/admin/demandesOrganisations",
    "/admin/demandesRecruteurs",
    "/admin/filter-users",
    "/admin/filter-organisations",
    "/admin/filter-demandes-recruteurs",
    "/admin/filter-demandes-organisations",
    "/admin/add-organisation",
    "/admin/delete-organisation/:id",
    "/admin/accept-organisation/:id",
    "/admin/deny-organisation/:id",
    "/admin/add-user",
    "/admin/activate-user/:id",
    "/admin/deactivate-user/:id",
    "/deconnexion",
    "/parametres",
    "/admin/accept-organisation/:id",
    "/admin/delete-organisation/:id",
    "/admin/deny-organisation/:id",
    "/admin/accept-recruteur/:id",
    "/admin/deny-recruteur/:id",
    "/admin/set-admin/:id",
    "/admin/update-organisation",
    "/admin/get-organisation/:id",
    "/admin/update-user",
    "/admin/get-user/:id"
  ];
  
  // Liste des chemins de recruteur
  const recruteurPaths = [
    "/recruteur", "/recruteur/recruteur_gestion_offres", "/recruteur/candidaturesList", 
    "/recruteur/recruteur_gestion_candidatures", "/recruteur/fiches_de_poste_list", 
    "/recruteur/fiches_de_poste", "/recruteur/recruteur_creer_fiche_de_poste", 
    "/recruteur/creer_organisation", "/recruteur/demande_organisation", 
    "/recruteur/recruteur_ajouter_offre", "/recruteur/recruteur_ajouter_offre_submit", 
    "/recruteur/filtrer-offre","/deconnexion", "/recruteur/filtrer-candidature", 
    "/candidat/dashboard", "/candidat/profil", "/candidat/offrelist",
    "/candidat/espace_candidat", "/candidat/candidat_candidaturesList",
    "/candidat/candidatures", "/candidat/fiche_de_poste", "/candidat/espace_candidat/candidater", '/recruteur/supprimer-offre', '/recruteur/fiche-de-poste',
    "/recruteur/modifier_offre", "/recruteur/modifier_offre_submit",
    "/recruteur/accueil", "/parametres","/candidat/filter-offre", "/candidat/supprimer-candidature/:id", 
    "/recruteur/download/:candidatureId"
  ];
  
  // Liste des chemins de candidat
  const candidatPaths = [
    "/candidat/dashboard", "/candidat/profil", "/candidat/offrelist",
    "/candidat/espace_candidat", "/candidat/candidat_candidaturesList",
    "/candidat/candidatures","/deconnexion", "/recruteur", "/recruteur/demande_organisation", 
    "/candidat/espace_candidat/candidater", "/candidat/fiche_de_poste", "/parametres","/candidat/filter-offre",  "/candidat/supprimer-candidature/:id",
    "/candidat/candidatures/filter-offre"
  ];

  if (nonSecurePaths.includes(req.path)) return next();
  
  // Authentification de l'utilisateur
  if (session.isConnected(req.session)) {
    if (req.session.statut === "administrateur") {
      if (pathMatches(req.path, adminPaths)) {
        return next();
      } else {
        return res.redirect("/admin/users");
      }
    } else if (req.session.statut === "recruteur") {
      if (pathMatches(req.path, recruteurPaths)) {
        return next();
      } else {
        return res.status(403).render("error", { message: "Unauthorized access", error: {} });
      }
    } else if (req.session.statut === "candidat") {
      if (pathMatches(req.path, candidatPaths)) {
        return next();
      } else {
        return res.status(403).render("error", { message: "Unauthorized access", error: {} });
      }
    } else {
      return res.status(403).render("error", { message: "Unauthorized access", error: {} });
    }
  } else {
    // Si non authentifié, rediriger vers la page de connexion
    return res.redirect("/connexion");
  }
});



app.use('/', indexRouter);
app.use('/candidat', candidatRouter);
app.use('/recruteur', recruteurRouter);
app.use('/admin', adminRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
