import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../db/connection.js';
import { config } from '../config/config.js';

// Standard email validation pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Helper function to sign JSON Web Tokens
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
};

// POST /api/auth/register
// Registers a new user with hashed password
export const register = (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. Validate required fields
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Name is required and cannot be empty'
      });
    }

    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const db = getDatabase();

    // 2. Prevent duplicate email registration
    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists'
      });
    }

    // 3. Hash password using bcrypt (salt rounds = 10)
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    // 4. Insert user into SQLite database using parameterized query
    const insertStmt = db.prepare(`
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
    `);

    const result = insertStmt.run(cleanName, cleanEmail, hashedPassword);
    const userId = Number(result.lastInsertRowid);

    // 5. Generate authentication token
    const token = generateToken({ id: userId, email: cleanEmail });

    // 6. Return response (never expose password or hash)
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: userId,
        name: cleanName,
        email: cleanEmail
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
// Verifies user credentials and generates a JWT
export const login = (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input presence
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are both required'
      });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const db = getDatabase();

    // 2. Find user by email
    const user = db.prepare('SELECT id, name, email, password FROM users WHERE email = ?').get(cleanEmail);

    // 3. Verify user existence and password comparison using bcrypt
    // Return generic message to prevent email enumeration / user discovery attacks
    if (!user || !bcrypt.compareSync(String(password), user.password)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // 4. Generate JWT token
    const token = generateToken(user);

    // 5. Return success with user details and token (never expose password hash)
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
// Protected endpoint: returns authenticated user profile
export const getMe = (req, res) => {
  // req.user is guaranteed to be populated by authenticate middleware
  return res.status(200).json({
    success: true,
    message: 'Authenticated user profile retrieved successfully',
    data: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      created_at: req.user.created_at
    }
  });
};
