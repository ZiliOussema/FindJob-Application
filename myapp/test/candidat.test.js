const request = require('supertest');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const candidatRouter = require('../routes/candidat.js');

jest.mock('../model/offre_emploi.js');
jest.mock('../model/candidature.js');
jest.mock('../model/fiche_de_poste.js');

const offreModel = require('../model/offre_emploi.js');
const candidatureModel = require('../model/candidature.js');
const ficheDePosteModel = require('../model/fiche_de_poste.js');

const app = express();
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
app.use(flash());
app.use((req, res, next) => {
  req.session.userId = 1; // Mock logged in user
  next();
});
app.use('/', candidatRouter);

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

describe('Candidat Routes', () => {

  describe('GET /espace_candidat', () => {
    it('should render the espace_candidat view with offres, villes, and organisations', async () => {
      offreModel.getAllExceptUserCandidatures.mockImplementation((userId, callback) => {
        callback([{ id: 1, title: 'Offre 1' }, { id: 2, title: 'Offre 2' }]);
      });
      ficheDePosteModel.getAllDistinctLieux.mockImplementation((callback) => {
        callback([{ ville: 'Paris' }, { ville: 'Lyon' }]);
      });
      ficheDePosteModel.getAllDistinctOrganisation.mockImplementation((callback) => {
        callback([{ organisation: 'Organisation 1' }, { organisation: 'Organisation 2' }]);
      });
      ficheDePosteModel.getAllDistinctMetier.mockImplementation((callback) => {
        callback([{ metier: 'Metier 1' }, { metier: 'Metier 2' }]);
      });

      const response = await request(app).get('/espace_candidat');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Espace Candidat');
    });

    it('should return 401 if user is not logged in', async () => {
      const app = express();
      app.set('view engine', 'ejs');
      app.use(express.json());
      app.use(express.urlencoded({ extended: false }));
      app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
      app.use(flash());
      app.use('/', candidatRouter);

      const response = await request(app).get('/espace_candidat');
      expect(response.status).toBe(401);
      expect(response.text).toContain('User not logged in');
    });
  });

  describe('POST /espace_candidat/candidater', () => {
    it('should return 400 if id_offre is missing', async () => {
      const response = await request(app)
        .post('/espace_candidat/candidater')
        .send({});
      expect(response.status).toBe(400);
      expect(response.text).toContain('id_offre is required');
    });
  });

  describe('POST /fiche_de_poste', () => {
    it('should return 400 if id_offre is missing', async () => {
      const response = await request(app)
        .post('/fiche_de_poste')
        .send({});
      expect(response.status).toBe(400);
      expect(response.text).toContain('id_offre is required');
    });

    it('should render the candidat_fiche_de_poste view with fiche', async () => {
      ficheDePosteModel.getFicheByIdOffreEmploi.mockImplementation((idOffre, callback) => {
        callback({ id: idOffre, title: 'Fiche 1' });
      });

      const response = await request(app)
        .post('/fiche_de_poste')
        .send({ id_offre: 1 });
      expect(response.status).toBe(200);
      expect(response.text).toContain('Fiche de poste');
    });
  });

  describe('GET /candidatures', () => {
    it('should render the candidat_candidatures view with candidatures', async () => {
      candidatureModel.getAllByUser.mockImplementation((userId, callback) => {
        callback([{ id: 1, title: 'Candidature 1' }, { id: 2, title: 'Candidature 2' }]);
      });
      ficheDePosteModel.getAllDistinctLieux.mockImplementation((callback) => {
        callback([{ ville: 'Paris' }, { ville: 'Lyon' }]);
      });
      ficheDePosteModel.getAllDistinctOrganisation.mockImplementation((callback) => {
        callback([{ organisation: 'Organisation 1' }, { organisation: 'Organisation 2' }]);
      });
      ficheDePosteModel.getAllDistinctMetier.mockImplementation((callback) => {
        callback([{ metier: 'Metier 1' }, { metier: 'Metier 2' }]);
      });

      const response = await request(app).get('/candidatures');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Espace Candidat');
    });

    it('should return 401 if user is not logged in', async () => {
      const app = express();
      app.set('view engine', 'ejs');
      app.use(express.json());
      app.use(express.urlencoded({ extended: false }));
      app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
      app.use(flash());
      app.use('/', candidatRouter);

      const response = await request(app).get('/candidatures');
      expect(response.status).toBe(401);
      expect(response.text).toContain('User not logged in');
    });
  });

  describe('POST /filter-offre', () => {
    it('should return 401 if user is not logged in', async () => {
      const app = express();
      app.set('view engine', 'ejs');
      app.use(express.json());
      app.use(express.urlencoded({ extended: false }));
      app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
      app.use(flash());
      app.use('/', candidatRouter);

      const response = await request(app)
        .post('/filter-offre')
        .send({});
      expect(response.status).toBe(401);
      expect(response.text).toContain('User not logged in');
    });

    it('should filter offres and render espace_candidat view', async () => {
      offreModel.filterOffreWithOrganisation.mockImplementation((organisationId, indication, ville, metier, teletravail, callback) => {
        callback([{ id: 1, title: 'Offre 1' }, { id: 2, title: 'Offre 2' }]);
      });
      ficheDePosteModel.getAllDistinctLieux.mockImplementation((callback) => {
        callback([{ ville: 'Paris' }, { ville: 'Lyon' }]);
      });
      ficheDePosteModel.getAllDistinctOrganisation.mockImplementation((callback) => {
        callback([{ organisation: 'Organisation 1' }, { organisation: 'Organisation 2' }]);
      });
      ficheDePosteModel.getAllDistinctMetier.mockImplementation((callback) => {
        callback([{ metier: 'Metier 1' }, { metier: 'Metier 2' }]);
      });

      const response = await request(app)
        .post('/filter-offre')
        .send({ organisation: '1', search: '', ville: 'Paris', teletravail: '', metier: '' });
      expect(response.status).toBe(200);
      expect(response.text).toContain('Offres filtrées');
    });
  });

  describe('GET /supprimer-candidature/:id', () => {
    it('should delete the candidature and redirect to /candidat/candidatures', async () => {
      candidatureModel.delete.mockImplementation((candidatureId, callback) => {
        callback(true);
      });

      const response = await request(app).get('/supprimer-candidature/1');
      expect(response.status).toBe(302);
      expect(response.header.location).toBe('/candidat/candidatures');
    });
  });

});
