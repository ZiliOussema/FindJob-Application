/*
const db = require('../model/db.js');
const utilisateur = require('../model/utilisateur.js');

jest.mock('../model/db.js');

describe('Utilisateur Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('readall', () => {
        it('should retrieve all users', done => {
            const mockResults = [
                { id_utilisateur: 1, adresseMail: 'user1@example.com' },
                { id_utilisateur: 2, adresseMail: 'user2@example.com' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            utilisateur.readall((results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });
    });

    describe('filterUser', () => {
        it('should filter users', done => {
            const mockResults = [{ id_utilisateur: 1, nom: 'User1', statut: 'active', actif: '1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            utilisateur.filterUser('active', '1', 'User1', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });
    });

    describe('create', () => {
        it('should create a new user and return insertId', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            utilisateur.create('test@example.com', 'password', 'John', 'Doe', '1234567890', (err, insertId) => {
                expect(err).toBeNull();
                expect(insertId).toBe(mockInsertId);
                done();
            });
        });

    });

    describe('activate', () => {
        it('should activate a user and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.activate(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            utilisateur.activate(1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });
    });

    describe('deactivate', () => {
        it('should deactivate a user and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.deactivate(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            utilisateur.deactivate(1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

    });

    describe('setAdmin', () => {
        it('should update a user to admin and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.setAdmin(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            utilisateur.setAdmin(1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

    });

    describe('isActive', () => {
        it('should check if a user is active', done => {
            const mockResult = [{ actif: 1 }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            utilisateur.isActive('test@example.com', (actif) => {
                expect(actif).toBe(1);
                done();
            });
        });
    });

    describe('getById', () => {
        it('should retrieve a user by id', done => {
            const mockResult = [{ id_utilisateur: 1, adresseMail: 'test@example.com' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            utilisateur.getById(1, (result) => {
                expect(result).toEqual(mockResult[0]);
                done();
            });
        });
    });
});
*/

const db = require('../model/db.js');
const utilisateur = require('../model/utilisateur.js');

jest.mock('../model/db.js');

describe('Utilisateur Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('readall', () => {
        it('should retrieve all utilisateurs ordered by prenom and nom', done => {
            const mockResults = [
                { id_utilisateur: 1, prenom: 'John', nom: 'Doe' },
                { id_utilisateur: 2, prenom: 'Jane', nom: 'Smith' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            utilisateur.readall((results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during readall', done => {
            const mockError = new Error('Read all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.readall(() => {});
            }).toThrow('Read all failed');
            done();
        });
    });

    describe('filterUser', () => {
        it('should filter utilisateurs based on statut, actif, and username', done => {
            const mockResults = [
                { id_utilisateur: 1, statut: 'candidat', actif: 1, nom: 'Doe' }
            ];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            utilisateur.filterUser('candidat', 1, 'Doe', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during filterUser', done => {
            const mockError = new Error('Filter user failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.filterUser('candidat', 1, 'Doe', () => {});
            }).toThrow('Filter user failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new utilisateur', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            utilisateur.create('test@example.com', 'password', 'Doe', 'John', '1234567890', (err, insertId) => {
                expect(err).toBeNull();
                expect(insertId).toBe(mockInsertId);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Create failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            utilisateur.create('test@example.com', 'password', 'Doe', 'John', '1234567890', (err, insertId) => {
                expect(err).toEqual(mockError);
                expect(insertId).toBeUndefined();
                done();
            });
        });
    });

    describe('activate', () => {
        it('should activate a utilisateur', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.activate(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during activate', done => {
            const mockError = new Error('Activate failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.activate(1, () => {});
            }).toThrow('Activate failed');
            done();
        });
    });

    describe('deactivate', () => {
        it('should deactivate a utilisateur', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.deactivate(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during deactivate', done => {
            const mockError = new Error('Deactivate failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.deactivate(1, () => {});
            }).toThrow('Deactivate failed');
            done();
        });
    });

    describe('setAdmin', () => {
        it('should set a utilisateur as administrateur', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.setAdmin(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during setAdmin', done => {
            const mockError = new Error('Set admin failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.setAdmin(1, () => {});
            }).toThrow('Set admin failed');
            done();
        });
    });

    describe('setRecruteur', () => {
        it('should set a utilisateur as recruteur', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.setRecruteur(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during setRecruteur', done => {
            const mockError = new Error('Set recruteur failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.setRecruteur(1, () => {});
            }).toThrow('Set recruteur failed');
            done();
        });
    });

    describe('isActive', () => {
        it('should return whether a utilisateur is active', done => {
            const mockResult = [{ actif: 1 }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            utilisateur.isActive('test@example.com', (result) => {
                expect(result).toBe(1);
                done();
            });
        });

        it('should handle errors during isActive', done => {
            const mockError = new Error('Is active failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.isActive('test@example.com', () => {});
            }).toThrow('Is active failed');
            done();
        });
    });

    describe('getById', () => {
        it('should retrieve a utilisateur by ID', done => {
            const mockResult = { id_utilisateur: 1, prenom: 'John', nom: 'Doe' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockResult]);
            });

            utilisateur.getById(1, (err, result) => {
                expect(err).toBeNull();
                expect(result).toEqual(mockResult);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Get by ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            utilisateur.getById(1, (err, result) => {
                expect(err).toEqual(mockError);
                expect(result).toBeNull();
                done();
            });
        });
    });

    describe('update', () => {
        it('should update a utilisateur without password', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.update(1, '', 'Doe', 'John', '1234567890', (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should update a utilisateur with password', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            utilisateur.update(1, 'newpassword', 'Doe', 'John', '1234567890', (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during update', done => {
            const mockError = new Error('Update failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                utilisateur.update(1, 'newpassword', 'Doe', 'John', '1234567890', () => {});
            }).toThrow('Update failed');
            done();
        });
    });

    describe('findByEmail', () => {
        it('should find a utilisateur by email', done => {
            const mockResult = { id_utilisateur: 1, adresseMail: 'test@example.com' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockResult]);
            });

            utilisateur.findByEmail('test@example.com', (err, result) => {
                expect(err).toBeNull();
                expect(result).toEqual(mockResult);
                done();
            });
        });

        it('should return null if no utilisateur found by email', done => {
            db.query.mockImplementation((sql            , params, callback) => {
                callback(null, []);
            });

            utilisateur.findByEmail('test@example.com', (err, result) => {
                expect(err).toBeNull();
                expect(result).toBeNull();
                done();
            });
        });

        it('should handle errors during findByEmail', done => {
            const mockError = new Error('Find by email failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            utilisateur.findByEmail('test@example.com', (err, result) => {
                expect(err).toEqual(mockError);
                expect(result).toBeUndefined();
                done();
            });
        });
    });
});

