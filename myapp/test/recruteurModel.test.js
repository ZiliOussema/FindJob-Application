const db = require('../model/db.js');
const recruteur = require('../model/recruteur.js');

jest.mock('../model/db.js');

describe('Recruteur Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getById', () => {
        it('should retrieve a recruteur by ID', done => {
            const mockResults = [{ id_recruteur: 1, nom: 'Recruteur1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            recruteur.getById(1, (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Get by ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                recruteur.getById(1, () => {});
            }).toThrow('Get by ID failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all recruteurs', done => {
            const mockResults = [
                { id_recruteur: 1, nom: 'Recruteur1', prenom: 'Prenom1', adresseMail: 'email1@example.com' },
                { id_recruteur: 2, nom: 'Recruteur2', prenom: 'Prenom2', adresseMail: 'email2@example.com' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            recruteur.getAll((results) => {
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
                recruteur.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new recruteur and return the insert ID', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            recruteur.create(true, 1, 1, (insertId) => {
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
                recruteur.create(true, 1, 1, () => {});
            }).toThrow('Create failed');
            done();
        });
    });

    describe('updateValidity', () => {
        it('should update the validity of a recruteur and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            recruteur.updateValidity(1, true, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            recruteur.updateValidity(1, true, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during updateValidity', done => {
            const mockError = new Error('Update failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                recruteur.updateValidity(1, true, () => {});
            }).toThrow('Update failed');
            done();
        });
    });

    describe('deleteById', () => {
        it('should delete a recruteur and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            recruteur.deleteById(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            recruteur.deleteById(1, (success) => {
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
                recruteur.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });
});
