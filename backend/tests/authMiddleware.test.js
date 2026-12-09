
const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'roomsync-test-secret';

const authMiddleware = require('../middleware/authMiddleware');

function createMocks(authorization) {
  const req = {
    headers: authorization === undefined
      ? {}
      : { authorization }
  };

  const res = {
    statusCode: null,
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(data) {
      this.body = data;
      return this;
    }
  };

  let nextCalled = false;

  const next = () => {
    nextCalled = true;
  };

  return { req, res, next, getNextCalled: () => nextCalled };
}

test('rejects requests without an authorization header', () => {
  const { req, res, next, getNextCalled } = createMocks();

  authMiddleware(req, res, next);

  assert.equal(res.statusCode, 401);
  assert.equal(getNextCalled(), false);
});

test('rejects authorization headers without Bearer format', () => {
  const { req, res, next, getNextCalled } =
    createMocks('InvalidTokenFormat');

  authMiddleware(req, res, next);

  assert.equal(res.statusCode, 401);
  assert.equal(getNextCalled(), false);
});

test('rejects invalid JWT tokens', () => {
  const { req, res, next, getNextCalled } =
    createMocks('Bearer invalid-token');

  authMiddleware(req, res, next);

  assert.equal(res.statusCode, 401);
  assert.equal(getNextCalled(), false);
});

test('rejects expired JWT tokens', () => {
  const token = jwt.sign(
    { userId: 'test-user-123' },
    process.env.JWT_SECRET,
    { expiresIn: -1 }
  );

  const { req, res, next, getNextCalled } =
    createMocks(`Bearer ${token}`);

  authMiddleware(req, res, next);

  assert.equal(res.statusCode, 401);
  assert.equal(getNextCalled(), false);
});

test('accepts valid JWT tokens and sets the user ID', () => {
  const token = jwt.sign(
    { userId: 'test-user-123' },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  const { req, res, next, getNextCalled } =
    createMocks(`Bearer ${token}`);

  authMiddleware(req, res, next);

  assert.equal(req.userId, 'test-user-123');
  assert.equal(getNextCalled(), true);
  assert.equal(res.statusCode, null);
});
