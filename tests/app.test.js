// tests/app.test.js
const request = require('supertest');
const app = require('../src/index');

describe('GET /', () => {
  it('répond avec un status 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });

  it('retourne un champ env', async () => {
    const res = await request(app).get('/');
    expect(res.body).toHaveProperty('env');
  });
});

describe('GET /health', () => {
  it('retourne status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});