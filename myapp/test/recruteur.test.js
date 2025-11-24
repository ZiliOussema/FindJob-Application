/*
const request = require('supertest');
const express = require('express');
const recruteurRouter = require('../routes/recruteur.js');

jest.mock('../model/offre_emploi.js');
jest.mock('../model/candidature.js');
jest.mock('../model/fiche_de_poste.js');

const offreEmploiModel = require('../model/offre_emploi.js');
const candidatureModel = require('../model/candidature.js');
const ficheDePosteModel = require('../model/fiche_de_poste.js');

const app = express();
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/', recruteurRouter);

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

describe('GET /recruteur_gestion_candidatures', () => {
    it('should render the recruteur_gestion_candidatures view with candidatures', async () => {
      candidatureModel.getAll.mockImplementation((callback) => {
        callback([{ id: 1, title: 'Candidature 1' }, { id: 2, title: 'Candidature 2' }]);
      });

      const response = await request(app).get('/recruteur_gestion_candidatures');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Accès recruteur');
    });
  });

// Ajout des nouveaux tests pour les autres routes recruteur
describe('GET /recruteur_gestion_offres', () => {
    it('should render the recruteur_gestion_offres view with offres', async () => {
      offreEmploiModel.getAll.mockImplementation((callback) => {
        callback([{ id: 1, title: 'Offre 1' }, { id: 2, title: 'Offre 2' }]);
      });

      const response = await request(app).get('/recruteur_gestion_offres');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Accès recruteur');
    });
  });

describe('GET /candidaturesList', () => {
    it('should render the candidaturesList view with candidatures', async () => {
      candidatureModel.getAll.mockImplementation((callback) => {
        callback([{ id: 1, title: 'Candidature 1' }, { id: 2, title: 'Candidature 2' }]);
      });

      const response = await request(app).get('/candidaturesList');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Liste des candidatures');
    });
  });

describe('GET /fiches_de_poste_list', () => {
    it('should render the fiches_de_poste_list view with fiches', async () => {
      ficheDePosteModel.getAll.mockImplementation((callback) => {
        callback([{ id: 1, title: 'Fiche 1' }, { id: 2, title: 'Fiche 2' }]);
      });

      const response = await request(app).get('/fiches_de_poste_list');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Liste des fiches de poste');
    });
  });

describe('GET /fiches_de_poste', () => {
    it('should render the fiches_de_poste view with fiches', async () => {
      ficheDePosteModel.getAll.mockImplementation((callback) => {
        callback([{ id: 1, title: 'Fiche 1' }, { id: 2, title: 'Fiche 2' }]);
      });

      const response = await request(app).get('/fiches_de_poste');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Fiches de poste');
    });
  });
*/

const request = require("supertest");
const app = require("../app");

describe('Recruteur Routes', () => {

    describe('GET /recruteur', () => {
        it('should render the recruteur view', async () => {
            const response = await request(app).get('/recruteur');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /recruteur/accueil', () => {
        it('should render the recruteur_accueil view', async () => {
            const response = await request(app).get('/recruteur/accueil');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /recruteur/recruteur_gestion_offres', () => {
        it('should render the recruteur_gestion_offres view with offres, villes, and metiers', async () => {
            const response = await request(app).get('/recruteur/recruteur_gestion_offres');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /recruteur/recruteur_gestion_candidatures', () => {
        it('should render the recruteur_gestion_candidatures view with candidatures and offres', async () => {
            const response = await request(app).get('/recruteur/recruteur_gestion_candidatures');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /recruteur/filtrer-candidature', () => {
        it('should return a 200 status code for valid input', async () => {
            const response = await request(app)
                .post('/recruteur/filtrer-candidature')
                .send({ date_candidature: '', nom_utilisateur: '', prenom_utilisateur: '', id_offre: '' });
            expect(response.statusCode).toBe(200);
        });
    });

    describe('GET /recruteur/fiches_de_poste', () => {
        it('should render the fiches_de_poste view with fiches', async () => {
            const response = await request(app).get('/recruteur/fiches_de_poste');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /recruteur/recruteur_creer_fiche_de_poste', () => {
        it('should render the recruteur_creer_fiche_de_poste view with metiers', async () => {
            const response = await request(app).get('/recruteur/recruteur_creer_fiche_de_poste');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /recruteur/recruteur_creer_fiche_de_poste', () => {
        it('should create a new fiche de poste and redirect to /recruteur/fiches_de_poste', async () => {
            const response = await request(app)
                .post('/recruteur/recruteur_creer_fiche_de_poste')
                .send({ intitule: 'Test', statut: 'Ouvert', responsable: 'John Doe', metier: 'Développeur', lieu: 'Paris', rythme_heure: 'Temps plein', rythme_teletravail: 'Possible' });
            expect(response.statusCode).toBe(302);
            expect(response.headers['location']).toBe('/recruteur/fiches_de_poste');
        });
    });

    describe('POST /recruteur/creer_organisation', () => {
        it('should create a new organisation and redirect to /recruteur', async () => {
            const response = await request(app)
                .post('/recruteur/creer_organisation')
                .send({ siren: '123456789', nomOrga: 'Test Organisation', typeOrga: 'Entreprise', siegeSocial: 'Paris' });
            expect(response.statusCode).toBe(302);
            expect(response.headers['location']).toBe('/recruteur');
        });
    });

    describe('POST /recruteur/demande_organisation', () => {
        it('should create a new demande organisation or return an error if the organisation does not exist', async () => {
            const response = await request(app)
                .post('/recruteur/demande_organisation')
                .send({ nomOrga: 'Test Organisation' });
            expect(response.statusCode).toBe(200); // Assuming it renders a view
        });
    });

    describe('GET /recruteur/recruteur_ajouter_offre', () => {
        it('should render the recruteur_ajouter_offre view with fiches', async () => {
            const response = await request(app).get('/recruteur/recruteur_ajouter_offre');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /recruteur/recruteur_ajouter_offre_submit', () => {
        it('should create a new offre emploi and redirect to /recruteur/recruteur_gestion_offres', async () => {
            const response = await request(app)
                .post('/recruteur/recruteur_ajouter_offre_submit')
                .send({ etat: 'Ouvert', dateVal: '2024-06-19', indication: 'Test', nbPiece: '3', fiche: '1', descriptif: 'Description' });
            expect(response.statusCode).toBe(302);
            expect(response.headers['location']).toBe('/recruteur/recruteur_gestion_offres');
        });
    });

    describe('POST /recruteur/filtrer-offre', () => {
        it('should filter offers and render the recruteur_gestion_offres view with filtered results', async () => {
            const response = await request(app)
                .post('/recruteur/filtrer-offre')
                .send({ indication: '', ville: '', teletravail: '', metier: '' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /recruteur/supprimer-offre', () => {
        it('should delete the specified offer and redirect to /recruteur/recruteur_gestion_offres', async () => {
            const response = await request(app)
                .post('/recruteur/supprimer-offre')
                .send({ offreId: '1' });
            expect(response.statusCode).toBe(302);
            expect(response.headers['location']).toBe('/recruteur/recruteur_gestion_offres');
        });
    });

    describe('POST /recruteur/fiche-de-poste', () => {
        it('should render the recruteur_fiche_de_poste view with fiche details', async () => {
            const response = await request(app)
                .post('/recruteur/fiche-de-poste')
                .send({ offreId: '1' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /recruteur/modifier_offre', () => {
        it('should render the recruteur_modifier_offre view with offer details and fiches', async () => {
            const response = await request(app)
                .post('/recruteur/modifier_offre')
                .send({ offreId: '1' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });



   

});
