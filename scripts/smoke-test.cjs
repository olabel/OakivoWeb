const assert = require('node:assert/strict');

const BASE_URL = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:3000';

const results = [];

async function runCheck(name, fn) {
  try {
    await fn();
    results.push({ name, passed: true });
    console.log(`PASS: ${name}`);
  } catch (err) {
    results.push({ name, passed: false, error: err.message });
    console.error(`FAIL: ${name} -> ${err.message}`);
  }
}

async function fetchText(path, init) {
  const res = await fetch(`${BASE_URL}${path}`, init);
  const text = await res.text();
  return { res, text };
}

async function waitForServerReady(maxAttempts = 20, delayMs = 500) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(`${BASE_URL}/api/health`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, delayMs));
  }
  throw new Error(`Server at ${BASE_URL} did not become ready in time`);
}

async function main() {
  await waitForServerReady();
  console.log(`Running Oakivo live smoke suite against ${BASE_URL}...\n`);

  const htmlRoutes = [
    '/',
    '/solutions',
    '/security',
    '/grader',
    '/atlantic-canada',
    '/roadmap',
    '/services',
    '/case-studies',
    '/insights',
    '/booking',
    '/compliance-grader',
    '/compliance-matrix',
    '/risk-calculator',
    '/about',
    '/careers',
    '/contact',
    '/privacy',
    '/methodology',
    '/verticals',
    '/insights/deterministic-systems-vs-stochastic-agents-enterprise-automation-2026',
    '/case-studies/atlantic-health-informatics',
    '/locations/moncton',
    '/locations/halifax',
    '/compliance/law-25',
    '/compliance/bill-c26',
  ];

  for (const route of htmlRoutes) {
    await runCheck(`GET ${route} returns HTTP 200 HTML`, async () => {
      const { res, text } = await fetchText(route);
      assert.equal(res.status, 200, `Expected 200, got ${res.status}`);
      assert.match(text, /<title>.*Oakivo/i, 'Missing Oakivo <title>');
      assert.match(text, /<h1[\s>]/i, 'Missing semantic <h1> in SSR/shell HTML');
    });
  }

  await runCheck('GET /?lang=fr sets html lang="fr" and French title', async () => {
    const { res, text } = await fetchText('/?lang=fr');
    assert.equal(res.status, 200);
    assert.match(text, /<html[^>]*lang="fr"/i, 'Expected <html lang="fr">');
    assert.match(text, /Automatisation|Sécurité Cloud Canada/i, 'Expected French title/copy');
  });

  await runCheck('GET /locations/moncton injects LocalBusiness JSON-LD schema', async () => {
    const { res, text } = await fetchText('/locations/moncton');
    assert.equal(res.status, 200);
    assert.match(text, /<script[^>]*type=["']application\/ld\+json["'][^>]*>[^<]*"LocalBusiness"/i, 'Missing LocalBusiness JSON-LD schema');
    assert.match(text, /Moncton/i, 'Missing Moncton reference in schema/page');
  });

  await runCheck('GET /insights/:id injects semantic <article> takeaways', async () => {
    const { res, text } = await fetchText('/insights/deterministic-systems-vs-stochastic-agents-enterprise-automation-2026');
    assert.equal(res.status, 200);
    assert.match(text, /<article>[\s\S]*Key Takeaways/i, 'Missing <article> with Key Takeaways');
  });

  await runCheck('GET unknown route returns HTTP 404', async () => {
    const { res } = await fetchText('/non-existent-smoke-check-route-404');
    assert.equal(res.status, 404, `Expected 404, got ${res.status}`);
  });

  await runCheck('GET /rss.xml returns valid RSS 2.0 XML', async () => {
    const { res, text } = await fetchText('/rss.xml');
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /xml/i);
    assert.match(text, /<rss version="2\.0"/);
    assert.match(text, /<item>/);
  });

  await runCheck('GET /feed.xml returns valid RSS 2.0 XML', async () => {
    const { res, text } = await fetchText('/feed.xml');
    assert.equal(res.status, 200);
    assert.match(text, /<rss version="2\.0"/);
  });

  await runCheck('GET /feed.json returns valid JSON Feed 1.1', async () => {
    const { res, text } = await fetchText('/feed.json');
    assert.equal(res.status, 200);
    const json = JSON.parse(text);
    assert.equal(json.version, 'https://jsonfeed.org/version/1.1');
    assert.ok(Array.isArray(json.items) && json.items.length >= 20, 'Expected >= 20 feed items');
  });

  await runCheck('GET /sitemap.xml returns valid XML urlset', async () => {
    const { res, text } = await fetchText('/sitemap.xml');
    assert.equal(res.status, 200);
    assert.match(text, /<urlset[^>]*>/);
    assert.match(text, /https:\/\/www\.oakivo\.com\/locations\/moncton/);
  });

  await runCheck('GET /api/health returns ok', async () => {
    const { res, text } = await fetchText('/api/health');
    assert.equal(res.status, 200);
    const json = JSON.parse(text);
    assert.equal(json.status, 'ok');
  });

  const assetPaths = [
    '/images/hero-video-frame.webp',
    '/images/compliance-grader-hero.webp',
    '/images/compliance-grader-hero.jpg',
    '/images/insights/deterministic-state-machines-enterprise-2026.jpg',
    '/images/insights/deterministic-state-machines-enterprise-2026.webp',
    '/images/insights/canadian-healthcare-data-sovereignty-2026.jpg',
    '/images/insights/canadian-healthcare-data-sovereignty-2026.webp',
    '/images/insights/zero-trust-architecture-2026.webp',
    '/assets/images/executive_approval.jpg',
    '/assets/images/executive_approval.webp',
    '/assets/images/precision_manufacturing.jpg',
    '/assets/images/precision_manufacturing.webp',
    '/assets/images/logistics_warehouse.jpg',
    '/assets/images/logistics_warehouse.webp',
    '/assets/images/health_clinic.jpg',
    '/assets/images/health_clinic.webp',
  ];

  for (const asset of assetPaths) {
    await runCheck(`Asset ${asset} returns HTTP 200`, async () => {
      const res = await fetch(`${BASE_URL}${asset}`);
      assert.equal(res.status, 200, `Expected 200 for ${asset}, got ${res.status}`);
      const buf = await res.arrayBuffer();
      assert.ok(buf.byteLength > 1024, `Asset ${asset} unexpectedly empty (${buf.byteLength} bytes)`);
    });
  }

  await runCheck('POST /api/chat rejects empty messages with 400', async () => {
    const { res } = await fetchText('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [], language: 'en' }),
    });
    assert.equal(res.status, 400);
  });

  await runCheck('POST /api/notify-form rejects invalid email with 400', async () => {
    const { res } = await fetchText('/api/notify-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'lead',
        data: { name: 'QA Test', email: 'not-an-email' },
      }),
    });
    assert.equal(res.status, 400);
  });

  await runCheck('POST /api/book-audit rejects invalid email with 400', async () => {
    const { res } = await fetchText('/api/book-audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'QA Test',
        email: 'bad-email-address',
        company: 'Oakivo QA',
      }),
    });
    assert.equal(res.status, 400);
  });

  await runCheck('POST /api/book-audit valid payload returns 200 with icsAttached=true', async () => {
    const { res, text } = await fetchText('/api/book-audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Smoke Verification Check',
        email: 'smoke-qa@example.com',
        company: 'Oakivo QA Verification',
        selectedDate: 'Mon Nov 30 2026',
        isoDate: '2026-11-30',
        selectedTime: '10:15 AM',
        timezone: 'AST',
        consultationFocus: 'Cloud & Security Architecture',
        meetingFormat: 'Google Meet',
        language: 'en',
      }),
    });
    assert.equal(res.status, 200, `Expected 200, got ${res.status}: ${text}`);
    const json = JSON.parse(text);
    assert.equal(json.success, true);
    assert.equal(json.icsAttached, true);
  });

  await runCheck('GET /api/email-audit-logs requires admin auth (401 when unauthenticated)', async () => {
    const { res } = await fetchText('/api/email-audit-logs');
    assert.equal(res.status, 401);
  });

  const failed = results.filter((r) => !r.passed);
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal smoke test error:', err);
  process.exitCode = 1;
});
