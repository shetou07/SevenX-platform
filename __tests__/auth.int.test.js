const request = require('supertest');
const app = require('../src/app');

let capturedResetText = null;

jest.mock('../src/services/emailService', () => ({
  sendEmail: (to, subject, text, html) => {
    capturedResetText = text;
    return Promise.resolve();
  },
}));

// Mock User model with an in-memory store and select-able queries
const mongoose = require('mongoose');
const ObjectId = mongoose.Types.ObjectId;

const users = {};
function resetStore() {
  for (const k of Object.keys(users)) delete users[k];
  capturedResetText = null;
}

jest.mock('../src/models/User', () => {
  return {
    create: jest.fn(async (data) => {
      const id = new ObjectId().toString();
      const u = { ...data, _id: id };
      users[id] = u;
      return u;
    }),
    findOne: jest.fn((query) => {
      const found = Object.values(users).find(u => u.email === query.email) || null;
      return { select: () => Promise.resolve(found) };
    }),
    findById: jest.fn((id) => {
      const found = users[id] || null;
      return { select: () => Promise.resolve(found) };
    }),
    findByIdAndUpdate: jest.fn((id, update, opts) => {
      let u = users[id];
      if (!u) return Promise.resolve(null);
      if (update.$set) u = { ...u, ...update.$set };
      else u = { ...u, ...update };
      users[id] = u;
      return Promise.resolve(u);
    }),
    findOneAndUpdate: jest.fn((query, update, opts) => {
      const found = Object.values(users).find(u => u.job === query.job && u.applicant === query.applicant) || null;
      if (!found && opts && opts.upsert) {
        const id = new ObjectId().toString();
        const u = { _id: id, ...query, ...(update.$set || {}), status: 'pending' };
        users[id] = u;
        return Promise.resolve(u);
      }
      if (found) {
        const id = found._id;
        const u = { ...found, ...(update.$set || {}) };
        users[id] = u;
        return Promise.resolve(u);
      }
      return Promise.resolve(null);
    }),
  };
});

describe('Auth flows (mocked DB)', () => {
  beforeEach(() => resetStore());

  test('register -> login -> refresh -> logout flow', async () => {
    process.env.ACCESS_TOKEN_SECRET = 'testaccesssecret';
    process.env.REFRESH_TOKEN_SECRET = 'testrefreshsecret';

    const user = { name: 'Alice', email: 'alice@example.com', password: 'password123' };
    const reg = await request(app).post('/api/auth/register').send(user);
    expect(reg.status).toBe(201);

    const login = await request(app).post('/api/auth/login').send({ email: user.email, password: user.password });
    expect(login.status).toBe(200);
    expect(login.body.data.accessToken).toBeDefined();
    expect(login.body.data.refreshToken).toBeDefined();
    const refresh1 = login.body.data.refreshToken;

    // refresh
    const refRes = await request(app).post('/api/auth/refresh').send({ refreshToken: refresh1 });
    expect(refRes.status).toBe(200);
    const refresh2 = refRes.body.data.refreshToken;
    expect(refresh2).toBeDefined();
    expect(refresh2).not.toEqual(refresh1);

    // logout with latest token should succeed
    const logout = await request(app).post('/api/auth/logout').send({ refreshToken: refresh2 });
    expect(logout.status).toBe(200);

    // using refresh2 again should fail
    const refFail = await request(app).post('/api/auth/refresh').send({ refreshToken: refresh2 });
    expect(refFail.status).toBe(401);
  });

  test('forgot-password -> reset-password flow', async () => {
    process.env.ACCESS_TOKEN_SECRET = 'testaccesssecret';
    process.env.REFRESH_TOKEN_SECRET = 'testrefreshsecret';

    const user = { name: 'Bob', email: 'bob@example.com', password: 'mypassword' };
    await request(app).post('/api/auth/register').send(user);

    const forgot = await request(app).post('/api/auth/forgot-password').send({ email: user.email });
    expect(forgot.status).toBe(200);
    expect(capturedResetText).toBeTruthy();
    const m = capturedResetText.match(/token=([a-f0-9]+)/i);
    expect(m).toBeTruthy();
    const token = m[1];

    const reset = await request(app).post('/api/auth/reset-password').send({ token, password: 'newpass123' });
    expect(reset.status).toBe(200);
    expect(reset.body.data.accessToken).toBeDefined();
    expect(reset.body.data.refreshToken).toBeDefined();

    // login with old password should fail
    const oldLogin = await request(app).post('/api/auth/login').send({ email: user.email, password: user.password });
    expect(oldLogin.status).toBe(401);

    // login with new password should succeed
    const newLogin = await request(app).post('/api/auth/login').send({ email: user.email, password: 'newpass123' });
    expect(newLogin.status).toBe(200);
  });
});
