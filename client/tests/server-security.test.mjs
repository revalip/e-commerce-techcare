import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  securityHeaders,
  createRateLimiter,
  sanitizeText,
  isValidEmail,
  isPositiveInt
} = require('../../server/src/middleware/security.js');

test('server securityHeaders sets hardening HTTP headers and calls next', () => {
  const headers = {};
  const removed = [];
  let nextCalled = false;

  const res = {
    setHeader(k, v) {
      headers[k] = v;
    },
    removeHeader(k) {
      removed.push(k);
    }
  };

  securityHeaders({}, res, () => {
    nextCalled = true;
  });

  assert.strictEqual(nextCalled, true);
  assert.strictEqual(headers['X-Content-Type-Options'], 'nosniff');
  assert.strictEqual(headers['X-Frame-Options'], 'DENY');
  assert.ok(removed.includes('X-Powered-By'));
});

test('server createRateLimiter blocks requests exceeding max limit', () => {
  const limiter = createRateLimiter({ windowMs: 60000, max: 2 });
  let statusCode = null;
  let body = null;
  let passed = 0;

  const req = { ip: '127.0.0.1' };
  const res = {
    status(code) {
      statusCode = code;
      return {
        json(payload) {
          body = payload;
        }
      };
    }
  };

  limiter(req, res, () => { passed += 1; });
  limiter(req, res, () => { passed += 1; });
  limiter(req, res, () => { passed += 1; });

  assert.strictEqual(passed, 2);
  assert.strictEqual(statusCode, 429);
  assert.strictEqual(body.success, false);
});

test('server validation helpers check positive integers, emails, and XSS stripping', () => {
  assert.strictEqual(isPositiveInt(1, 100), true);
  assert.strictEqual(isPositiveInt(0, 100), false);
  assert.strictEqual(isPositiveInt(-3, 100), false);
  assert.strictEqual(isPositiveInt(1.5, 100), false);
  assert.strictEqual(isValidEmail('admin@techcare.id'), true);
  assert.strictEqual(isValidEmail('bad-email'), false);
  assert.strictEqual(sanitizeText('<b>Test</b>javascript:x'), 'bTest/bx');
});
