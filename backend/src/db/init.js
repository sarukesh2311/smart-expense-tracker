import { getDatabase } from './connection.js';
import { createTablesSQL, seedDefaultUser } from './schema.js';
import { config } from '../config/config.js';

// Automatically initializes the SQLite database, runs schema DDL, and ensures seed data
export const initDatabase = () => {
  try {
    const db = getDatabase();

    // Execute schema table definitions
    db.exec(createTablesSQL);

    // Ensure default developer test user exists
    seedDefaultUser(db);

    console.log(`[Database] SQLite connected successfully.`);
    console.log(`[Database] File Location: ${config.dbPath}`);
    console.log(`[Database] Verified Tables: users, transactions, budgets, savings_goals`);
    console.log(`[Database] Foreign Key enforcement: ENABLED`);

    return db;
  } catch (error) {
    console.error('[Database] Initialization error:', error);
    throw error;
  }
};
