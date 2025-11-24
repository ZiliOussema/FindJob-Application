const session = require('express-session');
const sessionModule = require('../session');

jest.mock('express-session', () => {
    return jest.fn(() => (req, res, next) => {
        req.session = {};
        next();
    });
});

describe('Session Module', () => {
    let app;

    beforeEach(() => {
        app = {
            use: jest.fn(),
        };
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('init', () => {
        it('should initialize session middleware', () => {
            sessionModule.init(app);
            expect(app.use).toHaveBeenCalled();
            expect(session).toHaveBeenCalledWith(expect.objectContaining({
                secret: 'kkkkALLLDjsncjdnsjncdsnkzakznjqnzjxznqjnzopahziyhdvoavcha',
                resave: false,
                saveUninitialized: true,
                cookie: { maxAge: 60000 * 60 },
            }));
        });
    });

    describe('createSession', () => {
        it('should create a session with provided details', () => {
            const mockSession = {};
            const userDetails = {
                id: 1,
                nom: 'Doe',
                prenom: 'John',
                email: 'john.doe@example.com',
                statut: 'candidat',
                telephone: '1234567890',
                actif: 1,
            };

            const createdSession = sessionModule.createSession(
                mockSession,
                userDetails.id,
                userDetails.nom,
                userDetails.prenom,
                userDetails.email,
                userDetails.statut,
                userDetails.telephone,
                userDetails.actif
            );

            expect(createdSession).toEqual(expect.objectContaining({
                userId: userDetails.id,
                nom: userDetails.nom,
                prenom: userDetails.prenom,
                email: userDetails.email,
                statut: userDetails.statut,
                telephone: userDetails.telephone,
                actif: userDetails.actif,
            }));
        });
    });

    describe('isConnected', () => {
        it('should return true for a valid session', () => {
            const mockSession = {
                userId: 1,
                nom: 'Doe',
                prenom: 'John',
                email: 'john.doe@example.com',
                statut: 'candidat',
                telephone: '1234567890',
                actif: 1,
            };

            const isConnected = sessionModule.isConnected(mockSession);
            expect(isConnected).toBe(true);
        });

        it('should return false for an invalid session', () => {
            const mockSession = {
                userId: null,
                nom: 'Doe',
                prenom: 'John',
                email: 'john.doe@example.com',
                statut: 'candidat',
                telephone: '1234567890',
                actif: 1,
            };

            const isConnected = sessionModule.isConnected(mockSession);
            expect(isConnected).toBe(false);
        });

        it('should return false if session is inactive', () => {
            const mockSession = {
                userId: 1,
                nom: 'Doe',
                prenom: 'John',
                email: 'john.doe@example.com',
                statut: 'candidat',
                telephone: '1234567890',
                actif: 0,
            };

            const isConnected = sessionModule.isConnected(mockSession);
            expect(isConnected).toBe(false);
        });
    });

    describe('deleteSession', () => {
        it('should destroy the session', done => {
            const mockSession = {
                destroy: jest.fn((callback) => {
                    callback(null);
                }),
            };

            sessionModule.deleteSession(mockSession);

            expect(mockSession.destroy).toHaveBeenCalled();
            done();
        });

        it('should handle error during session destroy', done => {
            const mockSession = {
                destroy: jest.fn((callback) => {
                    callback(new Error('Destroy failed'));
                }),
            };

            console.log = jest.fn();

            sessionModule.deleteSession(mockSession);

            expect(mockSession.destroy).toHaveBeenCalled();
            expect(console.log).toHaveBeenCalledWith('Error destroying session:', expect.any(Error));
            done();
        });
    });
});
