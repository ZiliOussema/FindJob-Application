/*
const db = require('../model/db.js');
const demandeRecruteur = require('../model/demande_recruteurs.js');

jest.mock('../model/db.js');

describe('DemandeRecruteur Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should retrieve all demandes recruteurs', done => {
            const mockResults = [
                { nom_organisation: 'Org1', nom_utilisateur: 'Doe', prenom_utilisateur: 'John', email_utilisateur: 'john.doe@example.com', telephone_utilisateur: '1234567890' },
                { nom_organisation: 'Org2', nom_utilisateur: 'Smith', prenom_utilisateur: 'Jane', email_utilisateur: 'jane.smith@example.com', telephone_utilisateur: '0987654321' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            demandeRecruteur.getAll((results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('filterDemandeRecruteur', () => {
        it('should filter demandes recruteurs', done => {
            const mockResults = [{ nom_organisation: 'Org1', nom_utilisateur: 'Doe', prenom_utilisateur: 'John', email_utilisateur: 'john.doe@example.com', telephone_utilisateur: '1234567890' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            demandeRecruteur.filterDemandeRecruteur('Org1', 'Doe', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during filterDemandeRecruteur', done => {
            const mockError = new Error('Filter failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.filterDemandeRecruteur('Org1', 'Doe', () => {});
            }).toThrow('Filter failed');
            done();
        });
    });
});
*/

const db = require('../model/db.js');
const demandeRecruteur = require('../model/demande_recruteurs.js');

jest.mock('../model/db.js');

describe('DemandeRecruteur Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should retrieve all demandes recruteurs', done => {
            const mockResults = [
                { nom_organisation: 'Org1', nom_utilisateur: 'Doe', prenom_utilisateur: 'John', email_utilisateur: 'john.doe@example.com', telephone_utilisateur: '1234567890' },
                { nom_organisation: 'Org2', nom_utilisateur: 'Smith', prenom_utilisateur: 'Jane', email_utilisateur: 'jane.smith@example.com', telephone_utilisateur: '0987654321' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            demandeRecruteur.getAll((results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('filterDemandeRecruteur', () => {
        it('should filter demandes recruteurs', done => {
            const mockResults = [{ nom_organisation: 'Org1', nom_utilisateur: 'Doe', prenom_utilisateur: 'John', email_utilisateur: 'john.doe@example.com', telephone_utilisateur: '1234567890' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            demandeRecruteur.filterDemandeRecruteur('Org1', 'Doe', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during filterDemandeRecruteur', done => {
            const mockError = new Error('Filter failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.filterDemandeRecruteur('Org1', 'Doe', () => {});
            }).toThrow('Filter failed');
            done();
        });
    });

    // Tests pour getOrganisationIdByName
    describe('getOrganisationIdByName', () => {
        it('should retrieve organisation ID by name', done => {
            const mockResults = [{ id_organisation: 1 }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            demandeRecruteur.getOrganisationIdByName('Org1', (id) => {
                expect(id).toBe(1);
                done();
            });
        });

        it('should return null if organisation not found', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, []);
            });

            demandeRecruteur.getOrganisationIdByName('NonExistentOrg', (id) => {
                expect(id).toBeNull();
                done();
            });
        });

        it('should handle errors during getOrganisationIdByName', done => {
            const mockError = new Error('Query failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.getOrganisationIdByName('Org1', () => {});
            }).toThrow('Query failed');
            done();
        });
    });

    // Tests pour create
    describe('create', () => {
        it('should create a new demande recruteur', done => {
            const mockResult = { insertId: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            demandeRecruteur.create(1, 2, (insertId) => {
                expect(insertId).toBe(1);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Insert failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeRecruteur.create(1, 2, () => {});
            }).toThrow('Insert failed');
            done();
        });
    });

    // Tests pour deleteById
    describe('deleteById', () => {
        it('should delete a demande recruteur by id', done => {
            const mockResult = { affectedRows: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            demandeRecruteur.deleteById(1, (err, success) => {
                expect(err).toBeNull();
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows affected', done => {
            const mockResult = { affectedRows: 0 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            demandeRecruteur.deleteById(1, (err, success) => {
                expect(err).toBeNull();
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during deleteById', done => {
            const mockError = new Error('Delete failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            demandeRecruteur.deleteById(1, (err, success) => {
                expect(err).toEqual(mockError);
                expect(success).toBe(false);
                done();
            });
        });
    });

    // Tests pour getById
    describe('getById', () => {
        it('should retrieve demande recruteur by id', done => {
            const mockResult = {
                id_demande: 1,
                id_organisation: 1,
                nom_organisation: 'Org1',
                nom_utilisateur: 'Doe',
                id_utilisateur: 2,
                prenom_utilisateur: 'John',
                email_utilisateur: 'john.doe@example.com',
                telephone_utilisateur: '1234567890'
            };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockResult]);
            });

            demandeRecruteur.getById(1, (err, result) => {
                expect(err).toBeNull();
                expect(result).toEqual(mockResult);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Query failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            demandeRecruteur.getById(1, (err, result) => {
                expect(err).toEqual(mockError);
                expect(result).toBeNull();
                done();
            });
        });

        it('should return null if no demande found by id', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, []);
            });

            demandeRecruteur.getById(1, (err, result) => {
                expect(err).toBeNull();
                expect(result).toBeNull();
                done();
            });
        });
    });
});
