import app from './app.js';
import { config } from './config/config.js';
import { initDatabase } from './db/init.js';
import { closeDatabase } from './db/connection.js';

const PORT = config.port;

// Initialize SQLite database and verify tables before starting HTTP listener
try {
  initDatabase();
} catch (error) {
  console.error('Fatal: Failed to initialize SQLite database:', error);
  process.exit(1);
}

const server = app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`  Smart Expense Tracker Backend Server`);
  console.log(`  Environment: ${config.nodeEnv}`);
  console.log(`  Server Port: ${PORT}`);
  console.log(`  Root URL:    http://localhost:${PORT}/`);
  console.log(`  Health API:  http://localhost:${PORT}/api/health`);
  console.log(`  DB Test API: http://localhost:${PORT}/api/db-test`);
  console.log(`===============================================`);
});

// Graceful shutdown handling
process.on('SIGINT', () => {
  console.log('\nGracefully shutting down server and closing SQLite...');
  closeDatabase();
  server.close(() => {
    console.log('Server and database closed cleanly.');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('\nGracefully terminating server and closing SQLite...');
  closeDatabase();
  server.close(() => {
    console.log('Server and database terminated cleanly.');
    process.exit(0);
  });
});
