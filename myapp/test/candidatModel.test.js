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

            candidature.insert('2024-05-28', 1, 1, (insertId) => {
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
                candidature.insert('2024-05-28', 1, 1, () => {});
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
            const mockCandidatures = [{ id_candidature: 1, nom: 'Doe' }, { id_candidature: 2, nom: 'Smith' }];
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

    describe('getCandidaturesByRecruteurId', () => {
        it('should retrieve candidatures by recruteur ID', done => {
            const mockCandidatures = [{ id_candidature: 1, nom: 'Doe' }, { id_candidature: 2, nom: 'Smith' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockCandidatures);
            });

            candidature.getCandidaturesByRecruteurId(1, (results) => {
                expect(results).toEqual(mockCandidatures);
                done();
            });
        });

        it('should handle errors during getCandidaturesByRecruteurId', done => {
            const mockError = new Error('Get candidatures by recruteur ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.getCandidaturesByRecruteurId(1, () => {});
            }).toThrow('Get candidatures by recruteur ID failed');
            done();
        });
    });

    describe('getOffresByRecruteurId', () => {
        it('should retrieve offres by recruteur ID', done => {
            const mockOffres = [{ id_offre: 1, titre: 'Offre 1' }, { id_offre: 2, titre: 'Offre 2' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockOffres);
            });

            candidature.getOffresByRecruteurId(1, (results) => {
                expect(results).toEqual(mockOffres);
                done();
            });
        });

        it('should handle errors during getOffresByRecruteurId', done => {
            const mockError = new Error('Get offres by recruteur ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.getOffresByRecruteurId(1, () => {});
            }).toThrow('Get offres by recruteur ID failed');
            done();
        });
    });

    describe('filterCandidature', () => {
        it('should filter candidatures', done => {
            const mockCandidatures = [{ id_candidature: 1, nom: 'Doe' }, { id_candidature: 2, nom: 'Smith' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockCandidatures);
            });

            candidature.filterCandidature('2024-05-28', 'Doe', 'John', 1, (results) => {
                expect(results).toEqual(mockCandidatures);
                done();
            });
        });

        it('should handle errors during filterCandidature', done => {
            const mockError = new Error('Filter candidatures failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.filterCandidature('2024-05-28', 'Doe', 'John', 1, () => {});
            }).toThrow('Filter candidatures failed');
            done();
        });
    });

    describe('getAllByUser', () => {
        it('should retrieve all candidatures by user ID', done => {
            const mockCandidatures = [{ id_candidature: 1, nom: 'Doe' }, { id_candidature: 2, nom: 'Smith' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockCandidatures);
            });

            candidature.getAllByUser(1, (results) => {
                expect(results).toEqual(mockCandidatures);
                done();
            });
        });

        it('should handle errors during getAllByUser', done => {
            const mockError = new Error('Get all candidatures by user ID failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                candidature.getAllByUser(1, () => {});
            }).toThrow('Get all candidatures by user ID failed');
            done();
        });
    });
});
