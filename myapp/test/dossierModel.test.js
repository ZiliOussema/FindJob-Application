const request = require('supertest');
const express = require('express');
const dossier = require('../model/dossier');

jest.mock('../model/db');
const db = require('../model/db');

const app = express();
app.use(express.json());

describe('Dossier Model', () => {

    describe('insert', () => {
        it('should insert a new entry into the dossier table', async () => {
            const candidatureId = 1;
            const pieceId = 2;
            const insertId = 3;

            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { insertId });
            });

            dossier.insert(candidatureId, pieceId, (result) => {
                expect(result).toBe(insertId);
                expect(db.query).toHaveBeenCalledTimes(1);
                expect(db.query).toHaveBeenCalledWith(
                    "INSERT INTO dossier (candidature, piece) VALUES (?, ?)",
                    [candidatureId, pieceId],
                    expect.any(Function)
                );
            });
        });
    });

    describe('delete', () => {
        it('should delete an entry from the dossier table', async () => {
            const candidatureId = 1;
            const pieceId = 2;

            db.query.mockImplementation((sql, params, callback) => {
                callback(null, { affectedRows: 1 });
            });

            dossier.delete(candidatureId, pieceId, (result) => {
                expect(result).toBe(true);
                expect(db.query).toHaveBeenCalledTimes(1);
                expect(db.query).toHaveBeenCalledWith(
                    "DELETE FROM dossier WHERE candidature = ? AND piece = ?",
                    [candidatureId, pieceId],
                    expect.any(Function)
                );
            });
        });
    });

    describe('getPiecesByCandidature', () => {
        it('should retrieve all pieces associated with a candidature', async () => {
            const candidatureId = 1;
            const pieces = [{ fichier: 'file1.pdf' }, { fichier: 'file2.pdf' }];

            db.query.mockImplementation((sql, params, callback) => {
                callback(null, pieces);
            });

            dossier.getPiecesByCandidature(candidatureId, (results) => {
                expect(results).toEqual(pieces);
                expect(db.query).toHaveBeenCalledTimes(1);
                expect(db.query).toHaveBeenCalledWith(
                    "SELECT piece.fichier FROM dossier JOIN piece ON dossier.piece = piece.id_piece WHERE dossier.candidature = ?",
                    [candidatureId],
                    expect.any(Function)
                );
            });
        });
    });

});
