const db = require('../model/db.js');
const organisation = require('../model/organisation.js');

jest.mock('../model/db.js');

describe('Organisation Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });


    describe('getAll', () => {
        it('should retrieve all organisations', done => {
            const mockOrganisations = [{ id_organisation: 1, nom: 'Organisation 1' }, { id_organisation: 2, nom: 'Organisation 2' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockOrganisations);
            });

            organisation.getAll((results) => {
                expect(results).toEqual(mockOrganisations);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                organisation.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('getByName', () => {
        it('should retrieve an organisation by name', done => {
            const mockOrganisation = { id_organisation: 1, nom: 'Organisation 1' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockOrganisation]);
            });

            organisation.getByName('Organisation 1', (err, result) => {
                expect(result).toEqual(mockOrganisation);
                done();
            });
        });

        it('should return null if no organisation is found', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, []);
            });

            organisation.getByName('Organisation 1', (err, result) => {
                expect(result).toBeNull();
                done();
            });
        });

        it('should handle errors during getByName', done => {
            const mockError = new Error('Get by name failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            organisation.getByName('Organisation 1', (err, result) => {
                expect(err).toEqual(mockError);
                done();
            });
        });
    });



   

    describe('deleteById', () => {
        it('should delete an organisation and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            organisation.deleteById(1, (err, success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            organisation.deleteById(1, (err, success) => {
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during deleteById', done => {
            const mockError = new Error('Delete failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            organisation.deleteById(1, (err, success) => {
                expect(err).toEqual(mockError);
                done();
            });
        });
    });

    describe('getSiege', () => {
        it('should retrieve the siege_sociale of an organisation by ID', done => {
            const mockSiege = { siege_sociale: 'Address 1' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockSiege]);
            });

            organisation.getSiege(1, (result) => {
                expect(result).toEqual([mockSiege]);
                done();
            });
        });

        it('should handle errors during getSiege', done => {
            const mockError = new Error('Get siege failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                organisation.getSiege(1, () => {});
            }).toThrow('Get siege failed');
            done();
        });
    });

    describe('getRecruteurs', () => {
        it('should retrieve all recruteurs', done => {
            const mockRecruteurs = [{ id_recruteur: 1, nom_recruteur: 'Doe', prenom_recruteur: 'John' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockRecruteurs);
            });

            organisation.getRecruteurs((results) => {
                expect(results).toEqual(mockRecruteurs);
                done();
            });
        });

        it('should handle errors during getRecruteurs', done => {
            const mockError = new Error('Get recruteurs failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                organisation.getRecruteurs(() => {});
            }).toThrow('Get recruteurs failed');
            done();
        });
    });

    describe('filterOrganisation', () => {
        it('should filter organisations based on criteria', done => {
            const mockOrganisations = [{ id_organisation: 1, nom: 'Organisation 1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOrganisations);
            });

            organisation.filterOrganisation('Organisation 1', 'Type 1', 1, (results) => {
                expect(results).toEqual(mockOrganisations);
                done();
            });
        });

        it('should handle errors during filterOrganisation', done => {
            const mockError = new Error('Filter organisation failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                organisation.filterOrganisation('Organisation 1', 'Type 1', 1, () => {});
            }).toThrow('Filter organisation failed');
            done();
        });
    });

    describe('filterOffre', () => {
        it('should filter offres based on criteria', done => {
            const mockOffres = [{ id_offre: 1, indication: 'Offre 1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            organisation.filterOffre(1, 'Paris', 'Full-Time', 'Remote', 1, (results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });

        it('should handle errors during filterOffre', done => {
            const mockError = new Error('Filter offre failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                organisation.filterOffre(1, 'Paris', 'Full-Time', 'Remote', 1, () => {});
            }).toThrow('Filter offre failed');
            done();
        });
    });
});
