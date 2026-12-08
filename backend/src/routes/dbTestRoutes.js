import { Router } from 'express';
import {
  getDbStatus,
  createTestTransaction,
  getTestTransactions,
  deleteTestTransaction
} from '../controllers/dbTestController.js';

const router = Router();

// Development-only database test routes

// GET /api/db-test -> Connection status & table listing
router.get('/', getDbStatus);

// POST /api/db-test/transaction -> Insert sample transaction
router.post('/transaction', createTestTransaction);

// GET /api/db-test/transactions -> Fetch test transactions
router.get('/transactions', getTestTransactions);

// DELETE /api/db-test/transaction/:id -> Delete test transaction by ID
router.delete('/transaction/:id', deleteTestTransaction);

export default router;
