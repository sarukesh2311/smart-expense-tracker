import { Router } from 'express';
import { getHealthStatus } from '../controllers/healthController.js';

const router = Router();

// Route: GET /api/health
// Description: Returns API operational status and current timestamp
router.get('/health', getHealthStatus);

export default router;
