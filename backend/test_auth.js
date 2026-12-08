// Automated Authentication System Verification Suite (Phase 5)

import jwt from 'jsonwebtoken';
import app from './src/app.js';
import { getDatabase } from './src/db/connection.js';
import { initDatabase } from './src/db/init.js';
import { config } from './src/config/config.js';

const PORT = 5557; // Dedicated test port for auth tests
let allPassed = true;

const assert = (condition, testName) => {
  if (condition) {
    console.log(`[PASS] ${testName}`);
  } else {
    console.error(`[FAIL] ${testName}`);
    allPassed = false;
  }
};

console.log('=== Starting Phase 5 Authentication System Tests ===\n');

// 1. Initialize SQLite
initDatabase();
const db = getDatabase();

// Clean up previous test users if any
db.prepare("DELETE FROM users WHERE email IN ('sarah.connor@test.com', 'test.weak@test.com')").run();

// 2. Start HTTP server and run API tests
const server = app.listen(PORT, async () => {
  console.log(`Auth test server listening on port ${PORT}...\n`);

  try {
    // --- PART 1: REGISTRATION TESTS ---
    console.log('--- 1. Registration Test Suite ---');

    // Test 1.1: Register a new user with valid data
    const resReg = await fetch(`http://localhost:${PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Sarah Connor',
        email: 'sarah.connor@test.com',
        password: 'SecurePassword2026!'
      })
    });
    const dataReg = await resReg.json();

    assert(resReg.status === 201, 'POST /api/auth/register returns HTTP 201 Created');
    assert(dataReg.success === true, 'Registration response success is true');
    assert(dataReg.data && dataReg.data.id, 'User record created with ID');
    assert(dataReg.data.name === 'Sarah Connor', 'Returned user name matches');
    assert(dataReg.data.email === 'sarah.connor@test.com', 'Returned user email matches');
    assert(dataReg.token && typeof dataReg.token === 'string', 'JWT token issued upon registration');
    assert(!dataReg.data.password, 'Password is NEVER exposed in the response payload');

    // Verify database storage has bcrypt hash ($2a$ or $2b$)
    const storedUser = db.prepare("SELECT * FROM users WHERE email = 'sarah.connor@test.com'").get();
    const isBcryptHash = storedUser && (storedUser.password.startsWith('$2a$') || storedUser.password.startsWith('$2b$'));
    assert(
      isBcryptHash,
      `Password is securely hashed with bcrypt in SQLite (${storedUser?.password.substring(0, 7)}...)`
    );
    assert(storedUser.password !== 'SecurePassword2026!', 'Plaintext password is NEVER stored in database');

    // Test 1.2: Register with missing fields
    const resMissing = await fetch(`http://localhost:${PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'missing.name@test.com',
        password: 'SecurePassword2026!'
      })
    });
    assert(resMissing.status === 400, 'Registration with missing name rejected (HTTP 400)');

    // Test 1.3: Register with invalid email
    const resBadEmail = await fetch(`http://localhost:${PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bad Email User',
        email: 'not-an-email-address',
        password: 'SecurePassword2026!'
      })
    });
    assert(resBadEmail.status === 400, 'Registration with invalid email format rejected (HTTP 400)');

    // Test 1.4: Register with weak password (< 8 chars)
    const resWeakPass = await fetch(`http://localhost:${PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Weak Password User',
        email: 'test.weak@test.com',
        password: 'short'
      })
    });
    const dataWeakPass = await resWeakPass.json();
    assert(resWeakPass.status === 400, 'Registration with password < 8 characters rejected (HTTP 400)');
    assert(dataWeakPass.message.includes('8 characters'), 'Error message specifies 8-character requirement');

    // Test 1.5: Duplicate email registration
    const resDup = await fetch(`http://localhost:${PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate Sarah',
        email: 'sarah.connor@test.com',
        password: 'AnotherPassword2026!'
      })
    });
    assert(resDup.status === 409, 'Duplicate registration with existing email rejected with HTTP 409 Conflict');

    // --- PART 2: LOGIN TESTS ---
    console.log('\n--- 2. Login Test Suite ---');

    // Test 2.1: Login with correct credentials
    const resLogin = await fetch(`http://localhost:${PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sarah.connor@test.com',
        password: 'SecurePassword2026!'
      })
    });
    const dataLogin = await resLogin.json();

    assert(resLogin.status === 200, 'POST /api/auth/login returns HTTP 200 OK');
    assert(dataLogin.success === true, 'Login response success is true');
    assert(dataLogin.token && typeof dataLogin.token === 'string', 'JWT token returned upon successful login');
    assert(dataLogin.data.email === 'sarah.connor@test.com', 'User data returned with email');
    assert(!dataLogin.data.password, 'Password hash is NEVER exposed in login response');

    const validToken = dataLogin.token;

    // Test 2.2: Login with incorrect password
    const resWrongPass = await fetch(`http://localhost:${PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sarah.connor@test.com',
        password: 'WrongPassword123'
      })
    });
    const dataWrongPass = await resWrongPass.json();
    assert(resWrongPass.status === 401, 'Login with incorrect password rejected with HTTP 401 Unauthorized');
    assert(dataWrongPass.message === 'Invalid email or password', 'Generic error message used to prevent credential discovery');

    // Test 2.3: Login with unknown email
    const resUnknownEmail = await fetch(`http://localhost:${PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'nobody.exists@test.com',
        password: 'SecurePassword2026!'
      })
    });
    const dataUnknownEmail = await resUnknownEmail.json();
    assert(resUnknownEmail.status === 401, 'Login with non-existent email rejected with HTTP 401 Unauthorized');
    assert(dataUnknownEmail.message === 'Invalid email or password', 'Identical error message returned for unknown email');

    // Test 2.4: Login with missing fields
    const resMissingLogin = await fetch(`http://localhost:${PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'sarah.connor@test.com'
      })
    });
    assert(resMissingLogin.status === 400, 'Login with missing password rejected with HTTP 400 Bad Request');

    // --- PART 3: PROTECTED ROUTE & JWT TESTS (/api/auth/me) ---
    console.log('\n--- 3. Protected Route & JWT Middleware Tests ---');

    // Test 3.1: Access /api/auth/me with valid Bearer token
    const resMe = await fetch(`http://localhost:${PORT}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${validToken}`
      }
    });
    const dataMe = await resMe.json();
    assert(resMe.status === 200, 'GET /api/auth/me returns HTTP 200 with valid Bearer token');
    assert(dataMe.success === true, 'Response success is true');
    assert(dataMe.data.name === 'Sarah Connor', 'Authenticated user profile returned');
    assert(dataMe.data.email === 'sarah.connor@test.com', 'Authenticated email matches');

    // Test 3.2: Access /api/auth/me without token
    const resNoToken = await fetch(`http://localhost:${PORT}/api/auth/me`);
    assert(resNoToken.status === 401, 'Accessing /api/auth/me without Authorization header rejected (HTTP 401)');

    // Test 3.3: Access /api/auth/me with invalid/corrupt token
    const resBadToken = await fetch(`http://localhost:${PORT}/api/auth/me`, {
      headers: {
        Authorization: 'Bearer invalid.tampered.token'
      }
    });
    assert(resBadToken.status === 401, 'Accessing /api/auth/me with invalid token rejected (HTTP 401)');

    // Test 3.4: Access /api/auth/me with expired token
    const expiredToken = jwt.sign(
      { id: storedUser.id, email: storedUser.email },
      config.jwtSecret,
      { expiresIn: '-1s' }
    );
    const resExpired = await fetch(`http://localhost:${PORT}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${expiredToken}`
      }
    });
    const dataExpired = await resExpired.json();
    assert(resExpired.status === 401, 'Accessing /api/auth/me with expired token rejected (HTTP 401)');
    assert(dataExpired.message.includes('expired'), 'Response message informs user that token has expired');

    // Clean up test user
    db.prepare("DELETE FROM users WHERE email = 'sarah.connor@test.com'").run();

    console.log('\n======================================================');
    console.log(allPassed ? '>>> ALL PHASE 5 AUTHENTICATION TESTS PASSED! <<<' : '>>> SOME TESTS FAILED <<<');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Test execution error:', err);
    allPassed = false;
  } finally {
    server.close();
  }
});
