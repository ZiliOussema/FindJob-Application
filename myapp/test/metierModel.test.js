const db = require('../model/db.js');
const metier = require('../model/metier.js');

jest.mock('../model/db.js');

describe('Metier Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getById', () => {
        it('should retrieve a metier by its ID', done => {
            const mockResults = [{ id_metier: 1, intitule: 'Developer' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            metier.getById(1, (results) => {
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
                metier.getById(1, () => {});
            }).toThrow('Get by ID failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all metiers', done => {
            const mockResults = [
                { id_metier: 1, intitule: 'Developer' },
                { id_metier: 2, intitule: 'Designer' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            metier.getAll((results) => {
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
                metier.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new metier', done => {
            const mockResult = { insertId: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            metier.create('Developer', (insertId) => {
                expect(insertId).toBe(1);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Create failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                metier.create('Developer', () => {});
            }).toThrow('Create failed');
            done();
        });
    });

    describe('update', () => {
        it('should update an existing metier', done => {
            const mockResult = { affectedRows: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            metier.update(1, 'Senior Developer', (success) => {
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
                metier.update(1, 'Senior Developer', () => {});
            }).toThrow('Update failed');
            done();
        });
    });

    describe('deleteById', () => {
        it('should delete a metier by its ID', done => {
            const mockResult = { affectedRows: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            metier.deleteById(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during deleteById', done => {
            const mockError = new Error('Delete failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                metier.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });

    describe('getByIntitule', () => {
        it('should retrieve a metier by its intitule', done => {
            const mockResults = [{ id_metier: 1, intitule: 'Developer' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            metier.getByIntitule('Developer', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getByIntitule', done => {
            const mockError = new Error('Get by intitule failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                metier.getByIntitule('Developer', () => {});
            }).toThrow('Get by intitule failed');
            done();
        });
    });
});
