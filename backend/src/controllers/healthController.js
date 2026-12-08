// Health Check and Root Controllers

// GET /api/health
export const getHealthStatus = (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Smart Expense Tracker API is running',
    timestamp: new Date().toISOString()
  });
};

// GET /
export const getRootInfo = (req, res) => {
  return res.status(200).json({
    name: 'Smart Expense Tracker API',
    status: 'online',
    version: '1.0.0',
    availableEndpoints: {
      root: 'GET /',
      healthCheck: 'GET /api/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me (Protected)'
      },
      databaseTest: 'GET /api/db-test'
    }
  });
};
