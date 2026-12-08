import { getDatabase } from '../db/connection.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

const VALID_TYPES = ['income', 'expense'];

// GET /api/transactions
export const getTransactions = (req, res, next) => {
  try {
    const db = getDatabase();
    const { type, category } = req.query;

    let query = 'SELECT * FROM transactions WHERE user_id = ?';
    const params = [req.user.id];

    if (type && VALID_TYPES.includes(type)) {
      query += ' AND type = ?';
      params.push(type);
    }

    if (category && typeof category === 'string' && category.trim()) {
      query += ' AND category = ?';
      params.push(category.trim());
    }

    query += ' ORDER BY transaction_date DESC, id DESC';

    const transactions = db.prepare(query).all(...params);
    return successResponse(res, 200, 'Transactions retrieved successfully', transactions);
  } catch (error) {
    next(error);
  }
};

// GET /api/transactions/:id
export const getTransactionById = (req, res, next) => {
  try {
    const db = getDatabase();
    const transaction = db
      .prepare('SELECT * FROM transactions WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!transaction) {
      return errorResponse(res, 404, 'Transaction not found');
    }

    return successResponse(res, 200, 'Transaction retrieved successfully', transaction);
  } catch (error) {
    next(error);
  }
};

// POST /api/transactions
export const createTransaction = (req, res, next) => {
  try {
    const { title, amount, type, category, transaction_date, description = '' } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return errorResponse(res, 400, 'Title is required');
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return errorResponse(res, 400, 'Amount must be a number greater than 0');
    }

    if (!VALID_TYPES.includes(type)) {
      return errorResponse(res, 400, "Type must be either 'income' or 'expense'");
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return errorResponse(res, 400, 'Category is required');
    }

    if (!transaction_date || typeof transaction_date !== 'string' || !transaction_date.trim()) {
      return errorResponse(res, 400, 'Transaction date is required');
    }

    const db = getDatabase();
    const result = db
      .prepare(
        `INSERT INTO transactions (user_id, title, amount, type, category, transaction_date, description)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        req.user.id,
        title.trim(),
        numericAmount,
        type,
        category.trim(),
        transaction_date.trim(),
        typeof description === 'string' ? description.trim() : ''
      );

    const created = db
      .prepare('SELECT * FROM transactions WHERE id = ?')
      .get(Number(result.lastInsertRowid));

    return successResponse(res, 201, 'Transaction created successfully', created);
  } catch (error) {
    next(error);
  }
};

// PUT /api/transactions/:id
export const updateTransaction = (req, res, next) => {
  try {
    const db = getDatabase();
    const existing = db
      .prepare('SELECT * FROM transactions WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!existing) {
      return errorResponse(res, 404, 'Transaction not found');
    }

    const {
      title = existing.title,
      amount = existing.amount,
      type = existing.type,
      category = existing.category,
      transaction_date = existing.transaction_date,
      description = existing.description
    } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return errorResponse(res, 400, 'Title is required');
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return errorResponse(res, 400, 'Amount must be a number greater than 0');
    }

    if (!VALID_TYPES.includes(type)) {
      return errorResponse(res, 400, "Type must be either 'income' or 'expense'");
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return errorResponse(res, 400, 'Category is required');
    }

    if (!transaction_date || typeof transaction_date !== 'string' || !transaction_date.trim()) {
      return errorResponse(res, 400, 'Transaction date is required');
    }

    db.prepare(
      `UPDATE transactions
       SET title = ?, amount = ?, type = ?, category = ?, transaction_date = ?, description = ?
       WHERE id = ? AND user_id = ?`
    ).run(
      title.trim(),
      numericAmount,
      type,
      category.trim(),
      transaction_date.trim(),
      typeof description === 'string' ? description.trim() : '',
      req.params.id,
      req.user.id
    );

    const updated = db
      .prepare('SELECT * FROM transactions WHERE id = ?')
      .get(req.params.id);

    return successResponse(res, 200, 'Transaction updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/transactions/:id
export const deleteTransaction = (req, res, next) => {
  try {
    const db = getDatabase();
    const result = db
      .prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?')
      .run(req.params.id, req.user.id);

    if (result.changes === 0) {
      return errorResponse(res, 404, 'Transaction not found');
    }

    return successResponse(res, 200, 'Transaction deleted successfully');
  } catch (error) {
    next(error);
  }
};
