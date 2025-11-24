const db = require('../model/db.js');
const piece = require('../model/piece.js');

jest.mock('../model/db.js');

describe('Piece Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getById', () => {
        it('should retrieve a piece by its ID', done => {
            const mockResults = [{ id_piece: 1, fichier: 'file.pdf' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            piece.getById(1, (results) => {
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
                piece.getById(1, () => {});
            }).toThrow('Get by ID failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all pieces', done => {
            const mockResults = [
                { id_piece: 1, fichier: 'file1.pdf' },
                { id_piece: 2, fichier: 'file2.pdf' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            piece.getAll((results) => {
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
                piece.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('create', () => {
        it('should create a new piece', done => {
            const mockResult = { insertId: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            piece.create('file.pdf', (insertId) => {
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
                piece.create('file.pdf', () => {});
            }).toThrow('Create failed');
            done();
        });
    });

    describe('update', () => {
        it('should update an existing piece', done => {
            const mockResult = { affectedRows: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            piece.update(1, 'updated_file.pdf', (success) => {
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
                piece.update(1, 'updated_file.pdf', () => {});
            }).toThrow('Update failed');
            done();
        });
    });

    describe('deleteById', () => {
        it('should delete a piece by its ID', done => {
            const mockResult = { affectedRows: 1 };
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResult);
            });

            piece.deleteById(1, (success) => {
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
                piece.deleteById(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });
});
