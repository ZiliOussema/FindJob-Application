const db = require('../model/db.js');
const offreEmploi = require('../model/offre_emploi.js');

jest.mock('../model/db.js');

describe('OffreEmploi Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getById', () => {
        it('should retrieve an offre by ID', done => {
            const mockOffre = { id_offre: 1, indication: 'Test Offre' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockOffre]);
            });

            offreEmploi.getById(1, (err, result) => {
                expect(err).toBeNull();
                expect(result).toEqual(mockOffre);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Get by ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            offreEmploi.getById(1, (err, result) => {
                expect(err).toEqual(mockError);
                expect(result).toBeNull();
                done();
            });
        });
    });

    describe('getAll', () => {
        it('should retrieve all offres', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }, { id_offre: 2, indication: 'Offre 2' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockOffres);
            });

            offreEmploi.getAll((results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });
    });

    describe('getAllExceptUserCandidatures', () => {
        it('should retrieve all offres except user candidatures', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }, { id_offre: 2, indication: 'Offre 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            offreEmploi.getAllExceptUserCandidatures(1, (results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });
    });

    describe('create', () => {
        it('should create a new offre and return the insert ID', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            offreEmploi.create('publiee', '2024-06-18', 'Test Indication', 3, 1, 'Test Descriptif', (insertId) => {
                expect(insertId).toBe(mockInsertId);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Create failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                offreEmploi.create('publiee', '2024-06-18', 'Test Indication', 3, 1, 'Test Descriptif', () => {});
            }).toThrow('Create failed');
            done();
        });
    });

    describe('update', () => {
        it('should update an existing offre and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            offreEmploi.update(1, 'publiee', '2024-06-18', 'Test Indication', 3, 'Updated Descriptif', 1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            offreEmploi.update(1, 'publiee', '2024-06-18', 'Test Indication', 3, 'Updated Descriptif', 1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during update', done => {
            const mockError = new Error('Update failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                offreEmploi.update(1, 'publiee', '2024-06-18', 'Test Indication', 3, 'Updated Descriptif', 1, () => {});
            }).toThrow('Update failed');
            done();
        });
    });

    describe('deleteById', () => {
        it('should delete an offre and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            offreEmploi.deleteById(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            offreEmploi.deleteById(1, (success) => {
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
                offreEmploi.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });

    describe('getFichesByRecruteurId', () => {
        it('should retrieve fiches by recruteur ID', done => {
            const mockFiches = [{ id_fiche: 1, intitule: 'Fiche 1' }, { id_fiche: 2, intitule: 'Fiche 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockFiches);
            });

            offreEmploi.getFichesByRecruteurId(1, (results) => {
                expect(results).toEqual(mockFiches);
                done();
            });
        });

        it('should handle errors during getFichesByRecruteurId', done => {
            const mockError = new Error('Get fiches by recruteur ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                offreEmploi.getFichesByRecruteurId(1, () => {});
            }).toThrow('Get fiches by recruteur ID failed');
            done();
        });
    });

    describe('filterOffre', () => {
        it('should filter offres', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }, { id_offre: 2, indication: 'Offre 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            offreEmploi.filterOffre(1, 'Test Indication', 'Paris', 'Test Metier', 'Partiel', (err, results) => {
                expect(err).toBeNull();
                expect(results).toEqual(mockOffres);
                done();
            });
        });

        it('should handle errors during filterOffre', done => {
            const mockError = new Error('Filter offres failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            offreEmploi.filterOffre(1, 'Test Indication', 'Paris', 'Test Metier', 'Partiel', (err, results) => {
                expect(err).toEqual(mockError);
                expect(results).toBeUndefined();
                done();
            });
        });
    });

    describe('getFicheByIdOffre', () => {
        it('should retrieve fiche by offre ID', done => {
            const mockFiche = { id_fiche: 1, intitule: 'Fiche 1' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockFiche]);
            });

            offreEmploi.getFicheByIdOffre(1, (err, result) => {
                expect(err).toBeNull();
                expect(result).toEqual(mockFiche);
                done();
            });
        });

        it('should handle errors during getFicheByIdOffre', done => {
            const mockError = new Error('Get fiche by offre ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            offreEmploi.getFicheByIdOffre(1, (err, result) => {
                expect(err).toEqual(mockError);
                expect(result).toBeNull();
                done();
            });
        });
    });

    describe('filterOffreWithOrganisation', () => {
        it('should filter offres with organisation', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }, { id_offre: 2, indication: 'Offre 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            offreEmploi.filterOffreWithOrganisation('Test Organisation', 'Test Indication', 'Paris', 'Test Metier', 'Partiel', (results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });

        it('should handle errors during filterOffreWithOrganisation', done => {
            const mockError = new Error('Filter offres with organisation failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                offreEmploi.filterOffreWithOrganisation('Test Organisation', 'Test Indication', 'Paris', 'Test Metier', 'Partiel', () => {});
            }).toThrow('Filter offres with organisation failed');
            done();
        });
    });

    describe('filterOffreCandidatures', () => {
        it('should filter offres for candidatures', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }, { id_offre: 2, indication: 'Offre 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            offreEmploi.filterOffreCandidatures('Test Organisation', 'Test Indication', 'Paris', 'Test Metier', 'Partiel', 1, (results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });

        it('should handle errors during filterOffreCandidatures', done => {
            const mockError = new Error('Filter offres candidatures failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                offreEmploi.filterOffreCandidatures('Test Organisation', 'Test Indication', 'Paris', 'Test Metier', 'Partiel', 1, () => {});
            }).toThrow('Filter offres candidatures failed');
            done();
        });
    });
});
