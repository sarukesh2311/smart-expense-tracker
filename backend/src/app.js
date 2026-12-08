import express from 'express';
import cors from 'cors';
import { getRootInfo } from './controllers/healthController.js';
import healthRoutes from './routes/healthRoutes.js';
import dbTestRoutes from './routes/dbTestRoutes.js';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import savingsGoalRoutes from './routes/savingsGoalRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

// --- Core Middleware ---

// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Basic development request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// --- API Routes ---

// Root Endpoint (GET /)
app.get('/', getRootInfo);

// Authentication API Routes (/api/auth/register, /api/auth/login, /api/auth/me)
app.use('/api/auth', authRoutes);

// Resource API Routes (Protected by JWT)
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/savings-goals', savingsGoalRoutes);

// Health Check API Routes (GET /api/health)
app.use('/api', healthRoutes);

// Database Development Test Routes (e.g. GET /api/db-test)
app.use('/api/db-test', dbTestRoutes);

// --- Error Handling Middleware ---

// Handle 404 for undefined routes
app.use(notFoundHandler);

// Centralized error handling
app.use(errorHandler);

export default app;
