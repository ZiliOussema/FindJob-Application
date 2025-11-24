const db = require('../model/db.js');
const ficheDePoste = require('../model/fiche_de_poste.js');

jest.mock('../model/db.js');

describe('FicheDePoste Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getById', () => {
        it('should retrieve a fiche de poste by ID', done => {
            const mockFiche = { id_fiche: 1, intitule: 'Fiche 1' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockFiche]);
            });

            ficheDePoste.getById(1, (result) => {
                expect(result).toEqual([mockFiche]);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Get by ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getById(1, () => {});
            }).toThrow('Get by ID failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all fiches de poste', done => {
            const mockFiches = [{ id_fiche: 1, intitule: 'Fiche 1' }, { id_fiche: 2, intitule: 'Fiche 2' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockFiches);
            });

            ficheDePoste.getAll((results) => {
                expect(results).toEqual(mockFiches);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('getAllByRecruteurId', () => {
        it('should retrieve all fiches de poste by recruteur ID', done => {
            const mockFiches = [{ id_fiche: 1, intitule: 'Fiche 1' }, { id_fiche: 2, intitule: 'Fiche 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockFiches);
            });

            ficheDePoste.getAllByRecruteurId(1, (results) => {
                expect(results).toEqual(mockFiches);
                done();
            });
        });

        it('should handle errors during getAllByRecruteurId', done => {
            const mockError = new Error('Get all by recruteur ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getAllByRecruteurId(1, () => {});
            }).toThrow('Get all by recruteur ID failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new fiche de poste and return the insert ID', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            ficheDePoste.create('Intitule', 'Statut', 'Responsable', 'Metier', 'Lieu', 'Rythme Heure', 'Rythme Teletravail', 1, 1, (err, insertId) => {
                expect(insertId).toBe(mockInsertId);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Create failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            ficheDePoste.create('Intitule', 'Statut', 'Responsable', 'Metier', 'Lieu', 'Rythme Heure', 'Rythme Teletravail', 1, 1, (err, insertId) => {
                expect(err).toEqual(mockError);
                done();
            });
        });
    });


    describe('deleteById', () => {
        it('should delete a fiche de poste and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            ficheDePoste.deleteById(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            ficheDePoste.deleteById(1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during deleteById', done => {
            const mockError = new Error('Delete failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });

    describe('getAllDistinctLieux', () => {
        it('should retrieve all distinct lieux', done => {
            const mockLieux = [{ lieu: 'Paris' }, { lieu: 'Lyon' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockLieux);
            });

            ficheDePoste.getAllDistinctLieux((results) => {
                expect(results).toEqual(mockLieux);
                done();
            });
        });

        it('should handle errors during getAllDistinctLieux', done => {
            const mockError = new Error('Get all distinct lieux failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getAllDistinctLieux(() => {});
            }).toThrow('Get all distinct lieux failed');
            done();
        });
    });

    describe('getAllDistinctOrganisation', () => {
        it('should retrieve all distinct organisations', done => {
            const mockOrganisations = [{ nom: 'Organisation 1' }, { nom: 'Organisation 2' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockOrganisations);
            });

            ficheDePoste.getAllDistinctOrganisation((results) => {
                expect(results).toEqual(mockOrganisations);
                done();
            });
        });

        it('should handle errors during getAllDistinctOrganisation', done => {
            const mockError = new Error('Get all distinct organisations failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getAllDistinctOrganisation(() => {});
            }).toThrow('Get all distinct organisations failed');
            done();
        });
    });

   

    describe('getFicheByIdOffreEmploi', () => {
        it('should retrieve a fiche de poste by offre emploi ID', done => {
            const mockFiche = { id_fiche: 1, intitule: 'Fiche 1' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockFiche]);
            });

            ficheDePoste.getFicheByIdOffreEmploi(1, (result) => {
                expect(result).toEqual(mockFiche);
                done();
            });
        });

        it('should handle errors during getFicheByIdOffreEmploi', done => {
            const mockError = new Error('Get fiche by offre emploi ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                ficheDePoste.getFicheByIdOffreEmploi(1, () => {});
            }).toThrow('Get fiche by offre emploi ID failed');
            done();
        });
    });
});
