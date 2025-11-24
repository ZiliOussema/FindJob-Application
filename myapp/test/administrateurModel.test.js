const db = require('../model/db.js');
const admin = require('../model/administrateur.js');

jest.mock('../model/db.js');

describe('Admin Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('deleteById', () => {
        it('should delete an admin and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            admin.deleteById(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            admin.deleteById(1, (success) => {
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
                admin.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });

    describe('getById', () => {
        it('should retrieve an admin by ID', done => {
            const mockAdmin = { id_admin: 1, nom: 'Doe' };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, [mockAdmin]);
            });

            admin.getById(1, (result) => {
                expect(result).toEqual(mockAdmin);
                done();
            });
        });

        it('should handle errors during getById', done => {
            const mockError = new Error('Get by ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                admin.getById(1, () => {});
            }).toThrow('Get by ID failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all admins', done => {
            const mockAdmins = [{ id_admin: 1, nom: 'Doe' }, { id_admin: 2, nom: 'Smith' }];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockAdmins);
            });

            admin.getAll((results) => {
                expect(results).toEqual(mockAdmins);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                admin.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new admin and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            admin.create(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should handle errors during create', done => {
            const mockError = new Error('Create failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                admin.create(1, () => {});
            }).toThrow('Create failed');
            done();
        });
    });
});
