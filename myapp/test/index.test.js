/*
const request = require("supertest");
const app = require("../app");

describe("Test the root path", () => {
    test("It should response the GET method", done => {
        request(app)
            .get("/")
            .then(response => {
                expect(response.statusCode).toBe(200);
                done();
            });
    });
});
*/

const request = require('supertest');
const app = require('../app');

describe('Test des routes dans index.js', () => {
  // Test GET /
  describe('GET /', () => {
    it('devrait répondre avec le statut 200', async () => {
      const response = await request(app).get('/');
      expect(response.statusCode).toBe(200);
    });
  });

  // Test GET /connexion
  describe('GET /connexion', () => {
    it('devrait répondre avec le statut 200', async () => {
      const response = await request(app).get('/connexion');
      expect(response.statusCode).toBe(200);
    });
  });

  // Test POST /inscription
  describe('POST /inscription', () => {
    it('devrait rediriger vers /connexion avec un message de création', async () => {
      const newUser = {
        email: 'test@example.com',
        password: 'password',
        nom: 'John',
        prenom: 'Doe',
        telephone: '123456789'
      };

      const response = await request(app)
        .post('/inscription')
        .send(newUser)
        .redirects(1); // Nombre de redirections à suivre après le POST

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/connexion');
      expect(response.header['set-cookie']).toBeDefined();
    });
  });

  // Test POST /connexion
  describe('POST /connexion', () => {
    it('devrait rediriger vers /admin/users pour un utilisateur administrateur valide', async () => {
      const credentials = {
        email: 'admin@example.com',
        password: 'adminpassword'
      };

      const response = await request(app)
        .post('/connexion')
        .send(credentials)
        .redirects(1);

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/admin/users');
      expect(response.header['set-cookie']).toBeDefined();
    });

    it('devrait rediriger vers /recruteur/accueil pour un recruteur valide', async () => {
      const credentials = {
        email: 'recruteur@example.com',
        password: 'recruteurpassword'
      };

      const response = await request(app)
        .post('/connexion')
        .send(credentials)
        .redirects(1);

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/recruteur/accueil');
      expect(response.header['set-cookie']).toBeDefined();
    });

    it('devrait rediriger vers /candidat/espace_candidat pour un candidat valide', async () => {
      const credentials = {
        email: 'candidat@example.com',
        password: 'candidatpassword'
      };

      const response = await request(app)
        .post('/connexion')
        .send(credentials)
        .redirects(1);

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/candidat/espace_candidat');
      expect(response.header['set-cookie']).toBeDefined();
    });

    it('devrait rediriger vers /connexion avec un message d\'erreur pour des identifiants invalides', async () => {
      const credentials = {
        email: 'invalid@example.com',
        password: 'invalidpassword'
      };

      const response = await request(app)
        .post('/connexion')
        .send(credentials)
        .redirects(1);

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/connexion');
      expect(response.header['set-cookie']).toBeDefined();
    });
  });

  // Test GET /deconnexion
  describe('GET /deconnexion', () => {
    it('devrait rediriger vers /', async () => {
      const response = await request(app).get('/deconnexion');
      expect(response.statusCode).toBe(302); // Redirection HTTP status
      expect(response.header.location).toBe('/');
    });
  });

  // Test GET /parametres
  describe('GET /parametres', () => {
    it('devrait répondre avec le statut 200', async () => {
      const response = await request(app).get('/parametres');
      expect(response.statusCode).toBe(200);
    });
  });

  // Test POST /parametres
  describe('POST /parametres', () => {
    it('devrait rediriger vers /parametres avec un message de succès', async () => {
      const updatedUser = {
        nom: 'Jane',
        prenom: 'Smith',
        telephone: '987654321',
        password: 'newpassword'
      };

      const response = await request(app)
        .post('/parametres')
        .send(updatedUser)
        .redirects(1);

      expect(response.statusCode).toBe(200);
      expect(response.req.path).toBe('/parametres');
    });
  });
});

