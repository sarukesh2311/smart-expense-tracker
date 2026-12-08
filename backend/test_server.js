// Direct integration test for Smart Expense Tracker backend

import app from './src/app.js';

const PORT = 5555;
const server = app.listen(PORT, async () => {
  let allPassed = true;

  try {
    // 1. Test GET /
    console.log('1. Testing GET /:');
    const resRoot = await fetch(`http://localhost:${PORT}/`);
    const dataRoot = await resRoot.json();
    console.log(`   Status: ${resRoot.status}`);
    console.log(`   Response:`, JSON.stringify(dataRoot, null, 2));
    if (resRoot.status !== 200 || !dataRoot.name) allPassed = false;

    // 2. Test GET /api/health
    console.log('\n2. Testing GET /api/health:');
    const resHealth = await fetch(`http://localhost:${PORT}/api/health`);
    const dataHealth = await resHealth.json();
    console.log(`   Status: ${resHealth.status}`);
    console.log(`   Response:`, JSON.stringify(dataHealth, null, 2));
    if (resHealth.status !== 200 || dataHealth.success !== true) allPassed = false;

    // 3. Test 404 Nonexistent Endpoint
    console.log('\n3. Testing 404 on nonexistent endpoint (GET /api/unknown):');
    const res404 = await fetch(`http://localhost:${PORT}/api/unknown`);
    const data404 = await res404.json();
    console.log(`   Status: ${res404.status}`);
    console.log(`   Response:`, JSON.stringify(data404, null, 2));
    if (res404.status !== 404 || data404.success !== false) allPassed = false;

    // 4. Test Invalid JSON Body Handling
    console.log('\n4. Testing Invalid JSON body handling (POST /api/health):');
    const resBadJson = await fetch(`http://localhost:${PORT}/api/health`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"invalid": json'
    });
    const dataBadJson = await resBadJson.json();
    console.log(`   Status: ${resBadJson.status}`);
    console.log(`   Response:`, JSON.stringify(dataBadJson, null, 2));
    if (resBadJson.status !== 400 || dataBadJson.success !== false) allPassed = false;

    console.log(`\n========================================`);
    console.log(allPassed ? '>>> ALL BACKEND API TESTS PASSED! <<<' : '>>> SOME TESTS FAILED! <<<');
    console.log(`========================================`);
  } catch (err) {
    console.error('Test execution error:', err);
    allPassed = false;
  } finally {
    server.close();
  }
});
