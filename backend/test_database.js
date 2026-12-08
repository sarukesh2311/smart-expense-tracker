// Automated SQLite Database & Endpoint Verification Suite

import app from './src/app.js';
import { getDatabase } from './src/db/connection.js';
import { initDatabase } from './src/db/init.js';

const PORT = 5556;
let allPassed = true;

const assert = (condition, testName) => {
  if (condition) {
    console.log(`[PASS] ${testName}`);
  } else {
    console.error(`[FAIL] ${testName}`);
    allPassed = false;
  }
};

console.log('=== Starting Phase 4 SQLite Integration Tests ===\n');

// 1. Initialize SQLite directly and verify tables
try {
  const db = initDatabase();

  const tableRows = db
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")
    .all();
  const tableNames = tableRows.map((r) => r.name);

  assert(tableNames.includes('users'), 'Table "users" exists');
  assert(tableNames.includes('transactions'), 'Table "transactions" exists');
  assert(tableNames.includes('budgets'), 'Table "budgets" exists');
  assert(tableNames.includes('savings_goals'), 'Table "savings_goals" exists');

  // Verify foreign keys pragma
  const fkPragma = db.pragma('foreign_keys', { simple: true });
  assert(fkPragma === 1, 'PRAGMA foreign_keys is ENABLED (1)');

  // Verify default user seeded
  const user = db.prepare('SELECT * FROM users WHERE id = 1').get();
  assert(user && user.name === 'Alex Morgan', 'Default developer user Alex Morgan (ID: 1) is present');
} catch (err) {
  console.error('Database setup failed:', err);
  allPassed = false;
}

// 2. Start HTTP server and test API endpoints
const server = app.listen(PORT, async () => {
  console.log(`\nTest server listening on port ${PORT}...`);

  try {
    // Test A: GET /api/db-test
    console.log('\n--- Test A: GET /api/db-test ---');
    const resStatus = await fetch(`http://localhost:${PORT}/api/db-test`);
    const dataStatus = await resStatus.json();
    assert(resStatus.status === 200, 'GET /api/db-test returns HTTP 200');
    assert(dataStatus.success === true, 'Response success is true');
    assert(Array.isArray(dataStatus.tables) && dataStatus.tables.length >= 4, 'Returns all 4 created tables');

    // Test B: POST /api/db-test/transaction (Valid)
    console.log('\n--- Test B: POST /api/db-test/transaction (Valid Expense) ---');
    const resCreate = await fetch(`http://localhost:${PORT}/api/db-test/transaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Office Ergonomic Chair',
        amount: 299.99,
        type: 'expense',
        category: 'Shopping',
        transaction_date: '2026-11-21',
        description: 'New workstation chair',
        user_id: 1
      })
    });
    const dataCreate = await resCreate.json();
    assert(resCreate.status === 201, 'POST /api/db-test/transaction returns HTTP 201 Created');
    assert(dataCreate.data && dataCreate.data.id, 'Transaction record returned with auto-increment ID');
    assert(dataCreate.data.title === 'Office Ergonomic Chair', 'Title properly stored');
    assert(dataCreate.data.amount === 299.99, 'Amount properly stored');
    const insertedId = dataCreate.data?.id;

    // Test C: GET /api/db-test/transactions
    console.log('\n--- Test C: GET /api/db-test/transactions ---');
    const resList = await fetch(`http://localhost:${PORT}/api/db-test/transactions`);
    const dataList = await resList.json();
    assert(resList.status === 200, 'GET /api/db-test/transactions returns HTTP 200');
    assert(dataList.count >= 1, `Retrieved ${dataList.count} transaction(s)`);
    const found = dataList.data.some((t) => t.id === insertedId);
    assert(found, `Inserted transaction ID ${insertedId} present in list`);

    // Test D: Reject Negative or Zero Amount
    console.log('\n--- Test D: Reject Negative/Zero Amount ---');
    const resNegative = await fetch(`http://localhost:${PORT}/api/db-test/transaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Invalid Negative Expense',
        amount: -50,
        type: 'expense',
        category: 'Other'
      })
    });
    assert(resNegative.status === 400, 'Negative amount rejected with HTTP 400');

    // Test E: Reject Invalid Transaction Type
    console.log('\n--- Test E: Reject Invalid Type ---');
    const resInvalidType = await fetch(`http://localhost:${PORT}/api/db-test/transaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Invalid Type Test',
        amount: 100,
        type: 'crypto_transfer',
        category: 'Investments'
      })
    });
    assert(resInvalidType.status === 400, 'Invalid type rejected with HTTP 400');

    // Test F: Enforce Foreign Key Constraint
    console.log('\n--- Test F: Enforce Foreign Key Constraint ---');
    const resBadUser = await fetch(`http://localhost:${PORT}/api/db-test/transaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Nonexistent User Transaction',
        amount: 75,
        type: 'income',
        category: 'Freelance',
        user_id: 999999
      })
    });
    assert(resBadUser.status === 400, 'Nonexistent foreign key user rejected with HTTP 400');

    // Test G: DELETE /api/db-test/transaction/:id
    console.log('\n--- Test G: DELETE /api/db-test/transaction/:id ---');
    if (insertedId) {
      const resDelete = await fetch(`http://localhost:${PORT}/api/db-test/transaction/${insertedId}`, {
        method: 'DELETE'
      });
      const dataDelete = await resDelete.json();
      assert(resDelete.status === 200, `DELETE returns HTTP 200`);
      assert(dataDelete.success === true, 'Delete operation confirmed');

      const resCheckDeleted = await fetch(`http://localhost:${PORT}/api/db-test/transaction/${insertedId}`, {
        method: 'DELETE'
      });
      assert(resCheckDeleted.status === 404, 'Deleting already-deleted record returns HTTP 404');
    }

    // Test H: Unique Budget Category Constraint
    console.log('\n--- Test H: Unique Budget Constraint ---');
    const db = getDatabase();
    const insertBudgetStmt = db.prepare(`
      INSERT INTO budgets (user_id, category, amount, month, year)
      VALUES (?, ?, ?, ?, ?)
    `);

    db.prepare("DELETE FROM budgets WHERE category = 'TestCategory'").run();
    insertBudgetStmt.run(1, 'TestCategory', 500, 11, 2026);
    assert(true, 'First budget insert for User 1 / TestCategory / 11 / 2026 succeeds');

    let duplicateFailed = false;
    try {
      insertBudgetStmt.run(1, 'TestCategory', 600, 11, 2026);
    } catch (e) {
      if (e.code === 'SQLITE_CONSTRAINT_UNIQUE' || e.message.includes('UNIQUE')) {
        duplicateFailed = true;
      }
    }
    assert(duplicateFailed, 'Duplicate budget for same user/category/month/year blocked by UNIQUE constraint');
    db.prepare("DELETE FROM budgets WHERE category = 'TestCategory'").run();

    console.log('\n======================================================');
    console.log(allPassed ? '>>> ALL PHASE 4 DATABASE TESTS PASSED SUCCESSFULLY! <<<' : '>>> SOME TESTS FAILED <<<');
    console.log('======================================================\n');
  } catch (err) {
    console.error('Test execution error:', err);
    allPassed = false;
  } finally {
    server.close();
  }
});
