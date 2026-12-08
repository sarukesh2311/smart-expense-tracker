import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';
import { getDatabase } from '../db/connection.js';

// Reusable Authentication Middleware
// Validates JWT from Authorization header and attaches authenticated user to req.user
export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if Authorization header is present and starts with 'Bearer '
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: No token provided. Authorization header must be in format Bearer <token>'
      });
    }

    // Extract token string
    const token = authHeader.split(' ')[1];
    if (!token || token.trim() === '') {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Token is missing from Bearer authorization'
      });
    }

    // Verify token using JWT Secret
    let decoded;
    try {
      decoded = jwt.verify(token, config.jwtSecret);
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized: Token has expired. Please log in again'
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Invalid authentication token'
      });
    }

    // Look up user from database to ensure account still exists
    const db = getDatabase();
    const user = db
      .prepare('SELECT id, name, email, created_at FROM users WHERE id = ?')
      .get(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: The user belonging to this token no longer exists'
      });
    }

    // Attach authenticated user information to request
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
