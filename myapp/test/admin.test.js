const request = require("supertest");
const app = require("../app");

describe('Admin Routes', () => {

    describe('GET /admin/users', () => {
        it('should render the admin_utilisateurs view with users', async () => {
            const response = await request(app).get('/admin/users');
            expect(response.statusCode).toBe(200); 
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/demandesOrganisations', () => {
        it('should render the admin_gestion_organisations view with organisations and recruteurs', async () => {
            const response = await request(app).get('/admin/demandesOrganisations');
            expect(response.statusCode).toBe(200); 
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/demandesRecruteurs', () => {
        it('should render the admin_recruteurs view with demandes_recruteurs and organisations', async () => {
            const response = await request(app).get('/admin/demandesRecruteurs');
            expect(response.statusCode).toBe(200); 
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/organisations', () => {
        it('should render the admin_organisations view with demandes_organisations and recruteurs', async () => {
            const response = await request(app).get('/admin/organisations');
            expect(response.statusCode).toBe(200); 
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /admin/filter-users', () => {
        it('should return a 200 status code for valid input', async () => {
            const response = await request(app)
                .post('/admin/filter-users')
                .send({ statut: '', actif: '', username: '' });
            expect(response.statusCode).toBe(200);
        });
    });

    describe('POST /admin/filter-organisations', () => {
        it('should return a 200 status code for valid input', async () => {
            const response = await request(app)
                .post('/admin/filter-organisations')
                .send({ nom: 'test', type: 'test', recruteur: 'test' });
            expect(response.statusCode).toBe(200);
        });
    });

    describe('POST /admin/filter-demandes-recruteurs', () => {
        it('should return a 200 status code for valid input', async () => {
            const response = await request(app)
                .post('/admin/filter-demandes-recruteurs')
                .send({ nom_organisation: 'test', nom_recruteur: 'test' });
            expect(response.statusCode).toBe(200);
        });
    });

    describe('POST /admin/filter-demandes-organisations', () => {
        it('should return a 200 status code for valid input', async () => {
            const response = await request(app)
                .post('/admin/filter-demandes-organisations')
                .send({ nom_organisation: 'test', nom_recruteur: 'test', type: 'test' });
            expect(response.statusCode).toBe(200);
        });
    });

    describe('GET /admin/delete-organisation/:id', () => {
        it('should return a 200 status code and render the admin_gestion_organisations view', async () => {
            const response = await request(app).get('/admin/delete-organisation/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/deny-organisation/:id', () => {
        it('should return a 200 status code and render the admin_organisations view', async () => {
            const response = await request(app).get('/admin/deny-organisation/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /admin/add-user', () => {
        it('should return a 200 status code and render the admin_utilisateurs view', async () => {
            const response = await request(app)
                .post('/admin/add-user')
                .send({ adresseMail: 'test@test.com', nom: 'Test', prenom: 'User', telephone: '123456789', password: 'password' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/activate-user/:id', () => {
        it('should return a 200 status code and render the admin_utilisateurs view', async () => {
            const response = await request(app).get('/admin/activate-user/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/deactivate-user/:id', () => {
        it('should return a 200 status code and render the admin_utilisateurs view', async () => {
            const response = await request(app).get('/admin/deactivate-user/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/get-organisation/:id', () => {
        it('should return a 200 status code and render the admin_gestion_organisations view', async () => {
            const response = await request(app).get('/admin/get-organisation/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('POST /admin/update-organisation', () => {
        it('should return a 200 status code and render the admin_gestion_organisations view', async () => {
            const response = await request(app)
                .post('/admin/update-organisation')
                .send({ organisationId: '1', siren: '123', nom: 'Test Org', type: 'Type', siege_sociale: 'Address', ajout: 'Some data' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });


    describe('POST /admin/update-user', () => {
        it('should return a 200 status code and render the admin_utilisateurs view', async () => {
            const response = await request(app)
                .post('/admin/update-user')
                .send({ userId: '1', nom: 'Test', prenom: 'User', telephone: '123456789', password: 'newpassword' });
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

    describe('GET /admin/deny-recruteur/:id', () => {
        it('should return a 200 status code and render the admin_recruteurs view', async () => {
            const response = await request(app).get('/admin/deny-recruteur/1');
            expect(response.statusCode).toBe(200);
            expect(response.headers['content-type']).toMatch(/text\/html/);
        });
    });

});
