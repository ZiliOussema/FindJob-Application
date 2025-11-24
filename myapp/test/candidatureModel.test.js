const db = require('../model/db.js');
const candidature = require('../model/candidature.js');

jest.mock('../model/db.js');

describe('Candidature Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('insert', () => {
        it('should insert a new candidature and return the insert ID', done => {
            const mockInsertId = 1;
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId: mockInsertId });
            });

            candidature.insert('2024-05-28', (insertId) => {
                expect(insertId).toBe(mockInsertId);
                done();
            });
        });

        it('should handle errors during insert', done => {
            const mockError = new Error('Insert failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.insert('2024-05-28', () => {});
            }).toThrow('Insert failed');
            done();
        });
    });

    describe('delete', () => {
        it('should delete a candidature and return true if a row was affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            candidature.delete(1, (success) => {
                expect(success).toBe(true);
                done();
            });
        });

        it('should return false if no rows were affected', done => {
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 0 });
            });

            candidature.delete(1, (success) => {
                expect(success).toBe(false);
                done();
            });
        });

        it('should handle errors during delete', done => {
            const mockError = new Error('Delete failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.delete(1, () => {});
            }).toThrow('Delete failed');
            done();
        });
    });

    describe('getAll', () => {
        it('should retrieve all candidatures', done => {
            const mockCandidatures = [
                { id_candidature: 1, nom_utilisateur: 'Doe', prenom_utilisateur: 'John' },
                { id_candidature: 2, nom_utilisateur: 'Smith', prenom_utilisateur: 'Jane' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockCandidatures);
            });

            candidature.getAll((results) => {
                expect(results).toEqual(mockCandidatures);
                done();
            });
        });

        it('should handle errors during getAll', done => {
            const mockError = new Error('Get all failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });
});
