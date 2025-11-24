const db = require('../model/db.js');
const demandeOrganisation = require('../model/demande_organisation.js');

jest.mock('../model/db.js');

describe('DemandeOrganisation Module', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should retrieve all demandes organisations', done => {
            const mockResults = [
                { nom_organisation: 'Org1', siren: '123', type: 'Type1', siege_sociale: 'Address1', nom_recruteur: 'John', prenom_recruteur: 'Doe', email_recruteur: 'john.doe@example.com' },
                { nom_organisation: 'Org2', siren: '456', type: 'Type2', siege_sociale: 'Address2', nom_recruteur: 'Jane', prenom_recruteur: 'Smith', email_recruteur: 'jane.smith@example.com' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            demandeOrganisation.getAll((results) => {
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
                demandeOrganisation.getAll(() => {});
            }).toThrow('Get all failed');
            done();
        });
    });

    describe('getByRecruteur', () => {
        it('should retrieve demandes organisations by recruteur ID', done => {
            const mockResults = [{ id_demande: 1, nom: 'Org1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            demandeOrganisation.getByRecruteur(1, (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getByRecruteur', done => {
            const mockError = new Error('Get by Recruteur failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeOrganisation.getByRecruteur(1, () => {});
            }).toThrow('Get by Recruteur failed');
            done();
        });
    });

    describe('filterDemandeOrganisation', () => {
        it('should filter demandes organisations', done => {
            const mockResults = [{ nom_organisation: 'Org1', nom_recruteur: 'John', type: 'Type1' }];
            db.query.mockImplementation((sql, params, callback) => {
                callback(null, mockResults);
            });

            demandeOrganisation.filterDemandeOrganisation('Org1', 'John', 'Type1', (results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during filterDemandeOrganisation', done => {
            const mockError = new Error('Filter failed');
            db.query.mockImplementation((sql, params, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeOrganisation.filterDemandeOrganisation('Org1', 'John', 'Type1', () => {});
            }).toThrow('Filter failed');
            done();
        });
    });

    describe('getAllDemandesRecruteurs', () => {
        it('should retrieve all demandes recruteurs', done => {
            const mockResults = [
                { nom: 'John', prenom: 'Doe' },
                { nom: 'Jane', prenom: 'Smith' }
            ];
            db.query.mockImplementation((sql, callback) => {
                callback(null, mockResults);
            });

            demandeOrganisation.getAllDemandesRecruteurs((results) => {
                expect(results).toEqual(mockResults);
                done();
            });
        });

        it('should handle errors during getAllDemandesRecruteurs', done => {
            const mockError = new Error('Get all recruteurs failed');
            db.query.mockImplementation((sql, callback) => {
                callback(mockError);
            });

            expect(() => {
                demandeOrganisation.getAllDemandesRecruteurs(() => {});
            }).toThrow('Get all recruteurs failed');
            done();
        });
    });
});
