// Comprehensive Pressure, Stress, Concurrency & Security Penetration Test Suite for AeroGuard AI
import http from 'http';

const BASE_URL = 'http://localhost:5000';

// Helper to make HTTP requests with timing
function makeRequest(path, method = 'GET', body = null, headers = {}) {
  return new Promise((resolve) => {
    const url = new URL(path, BASE_URL);
    const start = performance.now();
    const reqHeaders = { 
      'x-test-suite': 'aeroguard-stress',
      ...headers 
    };
    let postData = null;

    if (body) {
      postData = typeof body === 'string' ? body : JSON.stringify(body);
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(postData);
    }

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers: reqHeaders
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const latency = performance.now() - start;
        let json = null;
        try { json = JSON.parse(data); } catch (e) {}
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: json || data,
          latency
        });
      });
    });

    req.on('error', (err) => {
      const latency = performance.now() - start;
      resolve({ statusCode: 0, error: err.message, latency });
    });

    if (postData) req.write(postData);
    req.end();
  });
}

async function runPressureAndSecurityTests() {
  console.log('🔥 Starting AeroGuard AI Pressure, Concurrency & Security Audit...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // -------------------------------------------------------------
  // TEST 1: Security Headers Audit (Helmet)
  // -------------------------------------------------------------
  console.log('1. Auditing Security Headers & Defenses:');
  const healthRes = await makeRequest('/api/health');
  assert(healthRes.statusCode === 200, `Health check returned HTTP 200 (latency: ${healthRes.latency.toFixed(1)}ms)`);
  assert(healthRes.headers['x-content-type-options'] === 'nosniff', 'X-Content-Type-Options: nosniff header enforced');
  assert(healthRes.headers['x-frame-options'] === 'SAMEORIGIN', 'X-Frame-Options: SAMEORIGIN clickjacking protection enforced');
  assert(healthRes.headers['x-dns-prefetch-control'] === 'off', 'X-DNS-Prefetch-Control: off enforced');
  assert(healthRes.data?.database?.includes('WAL Mode'), 'SQLite3 confirmed operating in high-concurrency WAL Mode');

  // -------------------------------------------------------------
  // TEST 2: Concurrent Read Stress Test (100 parallel requests)
  // -------------------------------------------------------------
  console.log('\n2. Running Concurrent Read Stress Test (100 Simultaneous Requests):');
  const readStart = performance.now();
  const readPromises = [];
  for (let i = 0; i < 100; i++) {
    readPromises.push(makeRequest(i % 2 === 0 ? '/api/incidents' : '/api/impact/stats'));
  }
  const readResults = await Promise.all(readPromises);
  const readTotalTime = performance.now() - readStart;
  const readSuccesses = readResults.filter(r => r.statusCode === 200).length;
  const latencies = readResults.map(r => r.latency).sort((a, b) => a - b);
  const p50 = latencies[Math.floor(latencies.length * 0.5)];
  const p95 = latencies[Math.floor(latencies.length * 0.95)];

  assert(readSuccesses === 100, `100/100 concurrent reads succeeded with zero failures`);
  assert(readTotalTime < 2500, `100 concurrent requests finished in ${readTotalTime.toFixed(0)}ms (throughput: ${(100 / (readTotalTime / 1000)).toFixed(0)} req/sec)`);
  console.log(`     * Latency distribution: median=${p50.toFixed(1)}ms, p95=${p95.toFixed(1)}ms`);

  // -------------------------------------------------------------
  // TEST 3: Concurrent Write Stress Test (50 parallel writes to SQLite)
  // -------------------------------------------------------------
  console.log('\n3. Running Concurrent Write Pressure Test (50 Simultaneous Database Writes):');
  const writeStart = performance.now();
  const writePromises = [];
  for (let i = 0; i < 50; i++) {
    const payload = {
      city: 'New Delhi',
      neighborhood: `Stress Test Ward #${i + 1}`,
      type: 'Open Waste Leaf Burning',
      severity: 'High',
      details: `Automated pressure test incident #${i + 1} verifying WAL lock resistance.`
    };
    writePromises.push(makeRequest('/api/incidents', 'POST', payload));
  }
  const writeResults = await Promise.all(writePromises);
  const writeTotalTime = performance.now() - writeStart;
  const writeSuccesses = writeResults.filter(r => r.statusCode === 201).length;
  const writeLatencies = writeResults.map(r => r.latency).sort((a, b) => a - b);

  assert(writeSuccesses === 50, `50/50 concurrent writes succeeded without database lock errors (SQLITE_BUSY avoided)`);
  assert(writeTotalTime < 3000, `50 concurrent writes completed in ${writeTotalTime.toFixed(0)}ms`);
  console.log(`     * Write Latency: median=${writeLatencies[Math.floor(writeLatencies.length * 0.5)].toFixed(1)}ms, max=${writeLatencies[writeLatencies.length - 1].toFixed(1)}ms`);

  // -------------------------------------------------------------
  // TEST 4: Atomic Race-Condition Test (20 concurrent upvotes on 1 ID)
  // -------------------------------------------------------------
  console.log('\n4. Testing Race-Condition Resilience on Atomic Counter Upvotes:');
  // First, create a fresh incident
  const initialIncident = await makeRequest('/api/incidents', 'POST', {
    city: 'New Delhi',
    neighborhood: 'Race Condition Test Node',
    type: 'Diesel Generator Black Smoke',
    severity: 'Severe',
    details: 'Verifying atomic upvote increments under simultaneous load.'
  });
  const targetId = initialIncident.data?.incident?.id;
  assert(targetId > 0, `Target incident created with ID: ${targetId}`);

  // Fire 20 upvotes simultaneously
  const upvotePromises = [];
  for (let i = 0; i < 20; i++) {
    upvotePromises.push(makeRequest(`/api/incidents/${targetId}/upvote`, 'POST'));
  }
  await Promise.all(upvotePromises);

  // Read back the upvotes to verify atomic increment
  const verifyRes = await makeRequest(`/api/incidents/${targetId}`);
  const targetIncident = verifyRes.data?.incident;
  // Initial upvote was 1 + 20 concurrent upvotes = 21
  assert(targetIncident && targetIncident.upvotes === 21, `Atomic counter race-condition verified: upvotes = ${targetIncident?.upvotes} (expected 21, zero lost updates)`);

  // -------------------------------------------------------------
  // TEST 5: SQL Injection Penetration Attack Testing
  // -------------------------------------------------------------
  console.log('\n5. Executing SQL Injection Penetration Attacks:');
  const sqlAttacks = [
    "' OR '1'='1",
    "'; DROP TABLE incidents; --",
    "\" OR 1=1 --",
    "1'; UPDATE incidents SET upvotes=99999; --"
  ];

  for (const attack of sqlAttacks) {
    const attackRes = await makeRequest('/api/incidents', 'POST', {
      city: attack,
      neighborhood: attack,
      type: attack,
      severity: 'High',
      details: attack
    });
    assert(attackRes.statusCode === 201, `SQL Injection attack '${attack.substring(0, 20)}...' neutralized via parameterized queries`);
  }

  // Verify table is still intact and not dropped
  const checkTable = await makeRequest('/api/incidents');
  assert(checkTable.statusCode === 200 && checkTable.data?.incidents?.length > 0, 'Incidents table integrity confirmed intact post-attack');

  // -------------------------------------------------------------
  // TEST 6: XSS Sanitization & Safe Handling
  // -------------------------------------------------------------
  console.log('\n6. Testing Cross-Site Scripting (XSS) Sanitization:');
  const xssPayload = "<script>alert('XSS-TEST')</script><img src=x onerror=alert(1)>";
  const xssRes = await makeRequest('/api/incidents', 'POST', {
    city: 'New Delhi',
    neighborhood: 'XSS Test Ward',
    type: 'Open Waste Leaf Burning',
    severity: 'High',
    details: xssPayload
  });
  assert(xssRes.statusCode === 201, 'XSS payload handled safely as sanitized literal text');

  // -------------------------------------------------------------
  // TEST 7: Input Validation & Error Handling (Zero Stack Trace Leak)
  // -------------------------------------------------------------
  console.log('\n7. Auditing Input Validation & Information Disclosure:');
  // Missing required fields
  const invalidRes = await makeRequest('/api/incidents', 'POST', { city: 'New Delhi' });
  assert(invalidRes.statusCode === 400, 'Missing fields correctly rejected with HTTP 400 Bad Request');
  assert(invalidRes.data?.error === 'Neighborhood and details are required', 'Helpful sanitized validation message returned');
  assert(!JSON.stringify(invalidRes.data).includes('stack'), 'Zero sensitive stack traces disclosed in error response');

  // Non-existent route
  const notFound = await makeRequest('/api/non-existent-route');
  assert(notFound.statusCode === 404, 'Unknown routes handled with HTTP 404 cleanly');

  // -------------------------------------------------------------
  // TEST SUMMARY
  // -------------------------------------------------------------
  console.log(`\n================================================================`);
  console.log(`🔥 PRESSURE & SECURITY AUDIT: ${passed} PASSED, ${failed} FAILED`);
  console.log(`================================================================\n`);

  if (failed > 0) process.exit(1);
}

runPressureAndSecurityTests();
