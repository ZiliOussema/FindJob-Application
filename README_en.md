# SR10 FindJob Application Project

FindJob Application is a web application designed to help you find your dream job.
Developed with Express.js, EJS and MySQL database, FindJob offers a comprehensive solution for job searching, combining ease of use and efficiency.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Testing](#testing)

## Installation

Follow these steps to install and configure the project:

1. **Clone the repository**
   ```bash
   git clone https://github.com/ZiliOussema/FindJob-Application.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd myapp
   ```

3. **Install dependencies**
   ```bash 
   npm install
   ```

## Usage

To run the application, use the following command:
```bash
npm start
```

Open your browser and navigate to http://localhost:3000 to see the application.

## Configuration

You can configure the application using environment variables. Create a ".env" file in the root directory and add the following lines:
```bash
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DATABASE=your_database_name
PATH=your_path_configuration
```

See `env.sample` for a complete example.

## Project Structure

Here is the organization of our project:

```
Conception et rapports/
├── Prototype/
├── classdiagram.png
├── classdiagram.puml
├── mld.txt
├── projet.sql
├── Rapport sécurité.pdf
├── Rapport test.pdf
├── usecasediagram.png
└── usecasediagram.puml

myapp/
├── bin/
├── coverage/
├── model/
├── node_modules/
├── public/
├── routes/
├── test/
├── views/
├── .env
├── .gitignore
├── app.js
├── package-lock.json
├── package.json
└── session.js
```

## Testing

Follow these steps to run the tests:

1. **Comment out the session management code in app.js**
   ```javascript
   // Middleware for authorization and redirection
   app.all("*", function (req, res, next) {

   const nonSecurePaths = ["/", "/inscription", "/connexion"];

   // List of admin paths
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
   
   // List of recruiter paths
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
   
   // List of candidate paths
   const candidatPaths = [
       "/candidat/dashboard", "/candidat/profil", "/candidat/offrelist",
       "/candidat/espace_candidat", "/candidat/candidat_candidaturesList",
       "/candidat/candidatures","/deconnexion", "/recruteur", "/recruteur/demande_organisation", 
       "/candidat/espace_candidat/candidater", "/candidat/fiche_de_poste", "/parametres","/candidat/filter-offre",  "/candidat/supprimer-candidature/:id",
       "/candidat/candidatures/filter-offre"
   ];

   if (nonSecurePaths.includes(req.path)) return next();
   
   // User authentication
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
       // If not authenticated, redirect to login page
       return res.redirect("/connexion");
   }
   });
   ```

2. **Run the following commands**
   ```bash 
   cd myapp 
   npm test
   ```