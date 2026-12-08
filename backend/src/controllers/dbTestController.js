import { getDatabase } from '../db/connection.js';

// GET /api/db-test
// Verifies connection and returns list of database tables
export const getDbStatus = (req, res, next) => {
  try {
    const db = getDatabase();

    // Query active table names from sqlite_master
    const tables = db
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC")
      .all();

    // Check count of records in users table
    const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;

    return res.status(200).json({
      success: true,
      message: 'SQLite database is connected and fully operational',
      databaseEngine: 'better-sqlite3',
      tables: tables.map((t) => t.name),
      defaultUsersCount: userCount
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/db-test/transaction
// Inserts a test transaction using parameterized queries
export const createTestTransaction = (req, res, next) => {
  try {
    const db = getDatabase();
    const {
      title,
      amount,
      type,
      category = 'General',
      transaction_date = new Date().toISOString().split('T')[0],
      description = '',
      user_id = 1
    } = req.body;

    // Basic input validations
    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Transaction title is required'
      });
    }

    const numAmount = Number(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Transaction amount must be a positive number greater than 0'
      });
    }

    if (!type || !['income', 'expense'].includes(type.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Transaction type must be either "income" or "expense"'
      });
    }

    // Parameterized SQL query to prevent SQL injection
    const insertStmt = db.prepare(`
      INSERT INTO transactions (user_id, title, amount, type, category, transaction_date, description)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insertStmt.run(
      user_id,
      title.trim(),
      numAmount,
      type.toLowerCase(),
      category.trim(),
      transaction_date,
      description ? description.trim() : null
    );

    // Retrieve inserted record
    const insertedTx = db
      .prepare('SELECT * FROM transactions WHERE id = ?')
      .get(result.lastInsertRowid);

    return res.status(201).json({
      success: true,
      message: 'Test transaction inserted successfully',
      data: insertedTx
    });
  } catch (error) {
    // Foreign key violation error handling
    if (error.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
      return res.status(400).json({
        success: false,
        message: 'Foreign key constraint failed: User does not exist'
      });
    }
    // Check constraint violation error handling
    if (error.code === 'SQLITE_CONSTRAINT_CHECK') {
      return res.status(400).json({
        success: false,
        message: 'Check constraint failed: Invalid amount or type constraint in SQLite'
      });
    }
    next(error);
  }
};

// GET /api/db-test/transactions
// Retrieves all saved test transactions
export const getTestTransactions = (req, res, next) => {
  try {
    const db = getDatabase();
    const transactions = db
      .prepare('SELECT * FROM transactions ORDER BY id DESC LIMIT 50')
      .all();

    return res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/db-test/transaction/:id
// Deletes a test transaction by ID
export const deleteTestTransaction = (req, res, next) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const deleteStmt = db.prepare('DELETE FROM transactions WHERE id = ?');
    const result = deleteStmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: `Transaction with ID ${id} not found`
      });
    }

    return res.status(200).json({
      success: true,
      message: `Transaction ${id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
