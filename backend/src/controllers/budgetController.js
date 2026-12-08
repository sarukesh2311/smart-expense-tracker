import { getDatabase } from '../db/connection.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

// GET /api/budgets
export const getBudgets = (req, res, next) => {
  try {
    const db = getDatabase();
    const { month, year } = req.query;

    let query = 'SELECT * FROM budgets WHERE user_id = ?';
    const params = [req.user.id];

    if (month !== undefined) {
      const m = Number(month);
      if (Number.isInteger(m) && m >= 1 && m <= 12) {
        query += ' AND month = ?';
        params.push(m);
      }
    }

    if (year !== undefined) {
      const y = Number(year);
      if (Number.isInteger(y) && y >= 2000) {
        query += ' AND year = ?';
        params.push(y);
      }
    }

    query += ' ORDER BY year DESC, month DESC, category ASC';

    const budgets = db.prepare(query).all(...params);
    return successResponse(res, 200, 'Budgets retrieved successfully', budgets);
  } catch (error) {
    next(error);
  }
};

// POST /api/budgets
export const createBudget = (req, res, next) => {
  try {
    const { category, amount, month, year } = req.body;

    if (!category || typeof category !== 'string' || !category.trim()) {
      return errorResponse(res, 400, 'Category is required');
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return errorResponse(res, 400, 'Amount must be a number greater than 0');
    }

    const numericMonth = Number(month);
    if (!Number.isInteger(numericMonth) || numericMonth < 1 || numericMonth > 12) {
      return errorResponse(res, 400, 'Month must be an integer between 1 and 12');
    }

    const numericYear = Number(year);
    if (!Number.isInteger(numericYear) || numericYear < 2000) {
      return errorResponse(res, 400, 'Year must be an integer >= 2000');
    }

    const db = getDatabase();
    const result = db
      .prepare(
        `INSERT INTO budgets (user_id, category, amount, month, year)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(req.user.id, category.trim(), numericAmount, numericMonth, numericYear);

    const created = db
      .prepare('SELECT * FROM budgets WHERE id = ?')
      .get(Number(result.lastInsertRowid));

    return successResponse(res, 201, 'Budget created successfully', created);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return errorResponse(res, 409, 'A budget for this category, month, and year already exists');
    }
    next(error);
  }
};

// PUT /api/budgets/:id
export const updateBudget = (req, res, next) => {
  try {
    const db = getDatabase();
    const existing = db
      .prepare('SELECT * FROM budgets WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!existing) {
      return errorResponse(res, 404, 'Budget not found');
    }

    const {
      category = existing.category,
      amount = existing.amount,
      month = existing.month,
      year = existing.year
    } = req.body;

    if (!category || typeof category !== 'string' || !category.trim()) {
      return errorResponse(res, 400, 'Category is required');
    }

    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return errorResponse(res, 400, 'Amount must be a number greater than 0');
    }

    const numericMonth = Number(month);
    if (!Number.isInteger(numericMonth) || numericMonth < 1 || numericMonth > 12) {
      return errorResponse(res, 400, 'Month must be an integer between 1 and 12');
    }

    const numericYear = Number(year);
    if (!Number.isInteger(numericYear) || numericYear < 2000) {
      return errorResponse(res, 400, 'Year must be an integer >= 2000');
    }

    db.prepare(
      `UPDATE budgets
       SET category = ?, amount = ?, month = ?, year = ?
       WHERE id = ? AND user_id = ?`
    ).run(category.trim(), numericAmount, numericMonth, numericYear, req.params.id, req.user.id);

    const updated = db
      .prepare('SELECT * FROM budgets WHERE id = ?')
      .get(req.params.id);

    return successResponse(res, 200, 'Budget updated successfully', updated);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return errorResponse(res, 409, 'A budget for this category, month, and year already exists');
    }
    next(error);
  }
};

// DELETE /api/budgets/:id
export const deleteBudget = (req, res, next) => {
  try {
    const db = getDatabase();
    const result = db
      .prepare('DELETE FROM budgets WHERE id = ? AND user_id = ?')
      .run(req.params.id, req.user.id);

    if (result.changes === 0) {
      return errorResponse(res, 404, 'Budget not found');
    }

    return successResponse(res, 200, 'Budget deleted successfully');
  } catch (error) {
    next(error);
  }
};
