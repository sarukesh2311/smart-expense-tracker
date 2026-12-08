import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { config } from '../config/config.js';

let dbInstance = null;

// Returns or creates a singleton SQLite database connection
export const getDatabase = () => {
  if (dbInstance) {
    return dbInstance;
  }

  const dbFilePath = config.dbPath;
  const dbDir = path.dirname(dbFilePath);

  // Ensure database directory exists
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Open SQLite database file
  dbInstance = new Database(dbFilePath);

  // Enable foreign key enforcement in SQLite
  dbInstance.pragma('foreign_keys = ON');

  // Enable Write-Ahead Logging (WAL) for better concurrent read/write performance
  dbInstance.pragma('journal_mode = WAL');

  return dbInstance;
};

// Closes connection gracefully if open
export const closeDatabase = () => {
  if (dbInstance && dbInstance.open) {
    dbInstance.close();
    dbInstance = null;
  }
};
