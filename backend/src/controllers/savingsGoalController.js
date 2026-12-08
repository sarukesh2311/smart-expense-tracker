import { getDatabase } from '../db/connection.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

// GET /api/savings-goals
export const getSavingsGoals = (req, res, next) => {
  try {
    const db = getDatabase();
    const goals = db
      .prepare('SELECT * FROM savings_goals WHERE user_id = ? ORDER BY deadline ASC, id DESC')
      .all(req.user.id);

    return successResponse(res, 200, 'Savings goals retrieved successfully', goals);
  } catch (error) {
    next(error);
  }
};

// POST /api/savings-goals
export const createSavingsGoal = (req, res, next) => {
  try {
    const { title, target_amount, current_amount = 0, deadline } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return errorResponse(res, 400, 'Title is required');
    }

    const numericTarget = Number(target_amount);
    if (!Number.isFinite(numericTarget) || numericTarget <= 0) {
      return errorResponse(res, 400, 'Target amount must be a number greater than 0');
    }

    const numericCurrent = Number(current_amount);
    if (!Number.isFinite(numericCurrent) || numericCurrent < 0) {
      return errorResponse(res, 400, 'Current amount must be a number >= 0');
    }

    if (!deadline || typeof deadline !== 'string' || !deadline.trim()) {
      return errorResponse(res, 400, 'Deadline is required');
    }

    const db = getDatabase();
    const result = db
      .prepare(
        `INSERT INTO savings_goals (user_id, title, target_amount, current_amount, deadline)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(req.user.id, title.trim(), numericTarget, numericCurrent, deadline.trim());

    const created = db
      .prepare('SELECT * FROM savings_goals WHERE id = ?')
      .get(Number(result.lastInsertRowid));

    return successResponse(res, 201, 'Savings goal created successfully', created);
  } catch (error) {
    next(error);
  }
};

// PUT /api/savings-goals/:id
export const updateSavingsGoal = (req, res, next) => {
  try {
    const db = getDatabase();
    const existing = db
      .prepare('SELECT * FROM savings_goals WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.id);

    if (!existing) {
      return errorResponse(res, 404, 'Savings goal not found');
    }

    const {
      title = existing.title,
      target_amount = existing.target_amount,
      current_amount = existing.current_amount,
      deadline = existing.deadline
    } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return errorResponse(res, 400, 'Title is required');
    }

    const numericTarget = Number(target_amount);
    if (!Number.isFinite(numericTarget) || numericTarget <= 0) {
      return errorResponse(res, 400, 'Target amount must be a number greater than 0');
    }

    const numericCurrent = Number(current_amount);
    if (!Number.isFinite(numericCurrent) || numericCurrent < 0) {
      return errorResponse(res, 400, 'Current amount must be a number >= 0');
    }

    if (!deadline || typeof deadline !== 'string' || !deadline.trim()) {
      return errorResponse(res, 400, 'Deadline is required');
    }

    db.prepare(
      `UPDATE savings_goals
       SET title = ?, target_amount = ?, current_amount = ?, deadline = ?
       WHERE id = ? AND user_id = ?`
    ).run(title.trim(), numericTarget, numericCurrent, deadline.trim(), req.params.id, req.user.id);

    const updated = db
      .prepare('SELECT * FROM savings_goals WHERE id = ?')
      .get(req.params.id);

    return successResponse(res, 200, 'Savings goal updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/savings-goals/:id
export const deleteSavingsGoal = (req, res, next) => {
  try {
    const db = getDatabase();
    const result = db
      .prepare('DELETE FROM savings_goals WHERE id = ? AND user_id = ?')
      .run(req.params.id, req.user.id);

    if (result.changes === 0) {
      return errorResponse(res, 404, 'Savings goal not found');
    }

    return successResponse(res, 200, 'Savings goal deleted successfully');
  } catch (error) {
    next(error);
  }
};
