-- Drop existing tables if they exist
DROP TABLE IF EXISTS dossier;
DROP TABLE IF EXISTS piece;
DROP TABLE IF EXISTS candidature;
DROP TABLE IF EXISTS editeur;
DROP TABLE IF EXISTS offre_emploi;
DROP TABLE IF EXISTS fiche_de_poste;
DROP TABLE IF EXISTS metier;
DROP TABLE IF EXISTS recruteur;
DROP TABLE IF EXISTS administrateur;
DROP TABLE IF EXISTS organisation;
DROP TABLE IF EXISTS utilisateur;
DROP TABLE IF EXISTS demande_organisation;
DROP TABLE IF EXISTS demande_recruteur;

-- Create utilisateur table
CREATE TABLE utilisateur (
  id_utilisateur INT PRIMARY KEY AUTO_INCREMENT,  
  adresseMail VARCHAR(255) UNIQUE, 
  nom  VARCHAR(30) NOT NULL, 
  prenom VARCHAR(30) NOT NULL, 
  telephone VARCHAR(30) NOT NULL, 
  actif BOOLEAN NOT NULL DEFAULT TRUE,
  date_creation TIMESTAMP,
  statut ENUM('candidat', 'recruteur', 'administrateur') NOT NULL DEFAULT 'candidat',
  pwd VARCHAR(30) NOT NULL
);

-- Create administrateur table
CREATE TABLE administrateur (
  id_admin INT PRIMARY KEY AUTO_INCREMENT,
  FOREIGN KEY (id_admin) REFERENCES utilisateur(id_utilisateur) ON DELETE CASCADE
);


-- Create organisation table
CREATE TABLE organisation (
  id_organisation INT PRIMARY KEY AUTO_INCREMENT, 
  siren VARCHAR(255) UNIQUE, 
  nom VARCHAR(255) NOT NULL, 
  type VARCHAR(255) NOT NULL CHECK (type IN ('association','eurl', 'sarl', 'sasu','autre')),  
  siege_sociale VARCHAR(255) NOT NULL,  
  ajout INT NOT NULL,
  FOREIGN KEY (ajout) REFERENCES administrateur(id_admin) ON DELETE CASCADE
); 
-- Create recruteur table
CREATE TABLE recruteur (
  id_recruteur INT PRIMARY KEY AUTO_INCREMENT,
  valide INT NOT NULL,
  organisation INT NOT NULL,
  FOREIGN KEY (organisation) REFERENCES organisation(id_organisation) ON DELETE CASCADE,  
  FOREIGN KEY (valide) REFERENCES administrateur(id_admin) ON DELETE CASCADE,
  FOREIGN KEY (id_recruteur) REFERENCES utilisateur(id_utilisateur) ON DELETE CASCADE
);

-- Create metier table
CREATE TABLE metier (
  id_metier INT PRIMARY KEY AUTO_INCREMENT, 
  intitule VARCHAR(255) NOT NULL
);




-- Create fiche_de_poste table
CREATE TABLE fiche_de_poste (
  id_fiche INT PRIMARY KEY AUTO_INCREMENT, 
  intitule VARCHAR(255) NOT NULL,
  statut VARCHAR(20) CHECK (statut IN ('cadre', 'etam', 'autre')), 
  responsable VARCHAR(255) NOT NULL, 
  lieu VARCHAR(255) NOT NULL, 
  rythme_heure INT NOT NULL, 
  rythme_teletravail BOOLEAN NOT NULL, 
  organisation INT NOT NULL,
  id_recruteur INT NOT NULL,
  metier INT NOT NULL,
  FOREIGN KEY (organisation) REFERENCES organisation(id_organisation) ON DELETE CASCADE,
  FOREIGN KEY (metier) REFERENCES metier(id_metier) ON DELETE CASCADE, 
  FOREIGN KEY (id_recruteur) REFERENCES recruteur(id_recruteur) ON DELETE CASCADE
); 

-- Create offre_emploi table
CREATE TABLE offre_emploi ( 
  id_offre INT PRIMARY KEY AUTO_INCREMENT, 
  etat VARCHAR(20) NOT NULL CHECK (etat IN ('non publiee', 'publiee', 'expiree')),
  date_validation DATE NOT NULL DEFAULT CURRENT_DATE,
  indication VARCHAR(255) NOT NULL, 
  nb_piece INT NOT NULL, 
  fiche INT NOT NULL, 
  descriptif TEXT NOT NULL,
  FOREIGN KEY (fiche) REFERENCES fiche_de_poste(id_fiche) ON DELETE CASCADE
);



-- Create candidature table
CREATE TABLE candidature ( 
  id_candidature INT PRIMARY KEY AUTO_INCREMENT, 
  date_candidature DATE NOT NULL DEFAULT CURRENT_DATE,
  id_utilisateur INT NOT NULL, 
  id_offre INT NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateur(id_utilisateur) ON DELETE CASCADE,
  FOREIGN KEY (id_offre) REFERENCES offre_emploi(id_offre) ON DELETE CASCADE
);

-- Create piece table
CREATE TABLE piece ( 
  id_piece INT PRIMARY KEY AUTO_INCREMENT,  
  fichier BLOB NOT NULL
);

    -- Create dossier table
    CREATE TABLE dossier ( 
    candidature INT,  
    piece INT,  
    PRIMARY KEY (candidature, piece),
    FOREIGN KEY (candidature) REFERENCES candidature(id_candidature) ON DELETE CASCADE,
    FOREIGN KEY (piece) REFERENCES piece(id_piece) ON DELETE CASCADE
    );

    -- Create demande_organisation table
    CREATE TABLE demande_organisation (
    id_demande INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(255) NOT NULL,  
    type VARCHAR(255) NOT NULL CHECK (type IN ('association', 'eurl', 'sarl', 'sasu', 'autre')),
    siege_sociale VARCHAR(255) NOT NULL,
    siren VARCHAR(255) NOT NULL,
    recruteur INT NOT NULL,
    FOREIGN KEY (recruteur) REFERENCES recruteur(id_recruteur) ON DELETE CASCADE
    );

    -- Create demande_recruteur table
    CREATE TABLE demande_recruteur (
    id_demande INT PRIMARY KEY AUTO_INCREMENT,
    id_organisation INT NOT NULL,
    id_utilisateur INT NOT NULL,
    FOREIGN KEY (id_organisation) REFERENCES organisation(id_organisation) ON DELETE CASCADE,
    FOREIGN KEY (id_utilisateur) REFERENCES utilisateur(id_utilisateur) ON DELETE CASCADE
    );
