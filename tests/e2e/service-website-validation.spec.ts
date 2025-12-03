import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';

// Helper to load city pages from JSON
function getCityPages() {
  const dataPath = path.join(process.cwd(), 'data', 'locations.json');
  if (!fs.existsSync(dataPath)) return [];
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  return data.locations || [];
}

interface TestResult {
  page: string;
  status: 'PASS' | 'FAIL';
  httpCode?: number;
  errors: string[];
  time: number;
}

const results: TestResult[] = [];

function recordResult(page: string, status: 'PASS' | 'FAIL', httpCode?: number, errors: string[] = [], time: number = 0) {
  results.push({ page, status, httpCode, errors, time });
}

// Test 1: Homepage loads
test('1. Homepage loads successfully', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  const httpCode = response?.status() || 0;

  if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  }

  // Check title
  const title = await page.title();
  if (!title || title.length < 20) {
    errors.push(`Title too short: "${title}"`);
  }

  // Check for H1
  const h1 = page.locator('h1').first();
  const h1Visible = await h1.isVisible().catch(() => false);
  if (!h1Visible) {
    errors.push('No H1 found');
  }

  // Check trust badges
  const trustBadges = page.locator('.trust-badge, [class*="trust"]').first();
  const hasTrust = await trustBadges.count().catch(() => 0) > 0;
  if (!hasTrust) {
    errors.push('No trust badges found');
  }

  // Check for CTA buttons
  const buttons = page.locator('button, a[class*="btn"]').count();
  const hasButtons = await buttons > 0;
  if (!hasButtons) {
    errors.push('No CTA buttons found');
  }

  // Check footer
  const footer = page.locator('footer').first();
  const hasFooter = await footer.isVisible().catch(() => false);
  if (!hasFooter) {
    errors.push('No footer found');
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/ (Homepage)', status, httpCode, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 2: Services page
test('2. Services page loads', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  const response = await page.goto(`${BASE_URL}/services`, { waitUntil: 'networkidle' });
  const httpCode = response?.status() || 0;

  if (httpCode === 404) {
    errors.push('Page not found (404)');
  } else if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  } else {
    const h1 = page.locator('h1').first();
    const hasHeading = await h1.isVisible().catch(() => false);
    if (!hasHeading) errors.push('No H1 heading');
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/services', status, httpCode, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 3: Locations index page
test('3. Locations index page loads', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  const response = await page.goto(`${BASE_URL}/locations`, { waitUntil: 'networkidle' });
  const httpCode = response?.status() || 0;

  if (httpCode === 404) {
    errors.push('Page not found (404)');
  } else if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  } else {
    const h1 = page.locator('h1').first();
    const hasHeading = await h1.isVisible().catch(() => false);
    if (!hasHeading) errors.push('No H1 heading');
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/locations', status, httpCode, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 4: State pages
test('4. State pages load (California & Florida)', async ({ page }) => {
  const start = Date.now();
  const states = ['california', 'florida'];
  let allErrors: string[] = [];
  let httpCode = 0;

  for (const state of states) {
    const response = await page.goto(`${BASE_URL}/locations/${state}`, { waitUntil: 'networkidle' });
    httpCode = response?.status() || 0;

    if (httpCode === 404) {
      allErrors.push(`${state}: 404`);
    } else if (httpCode !== 200) {
      allErrors.push(`${state}: HTTP ${httpCode}`);
    } else {
      const h1 = page.locator('h1').first();
      const hasHeading = await h1.isVisible().catch(() => false);
      if (!hasHeading) allErrors.push(`${state}: No H1`);
    }
  }

  const status = allErrors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/locations/[state]', status, httpCode, allErrors, Date.now() - start);
  expect(allErrors).toHaveLength(0);
});

// Test 5: City pages - Load test (sample)
test('5. City pages load without 404s', async ({ page }) => {
  const start = Date.now();
  const cities = getCityPages().slice(0, 5);
  if (cities.length === 0) {
    console.log('No city data found - skipping');
    return;
  }

  const errors: string[] = [];

  for (const city of cities) {
    const stateSlug = city.stateCode === 'CA' ? 'california' : city.stateCode === 'FL' ? 'florida' : city.stateCode.toLowerCase();
    const citySlug = city.slug || `${city.city.toLowerCase().replace(/\s+/g, '-')}`;
    const url = `/locations/${stateSlug}/${citySlug}`;

    const response = await page.goto(`${BASE_URL}${url}`, { waitUntil: 'networkidle' });
    const httpCode = response?.status() || 0;

    if (httpCode === 404) {
      errors.push(`${city.city}: 404`);
    } else if (httpCode !== 200) {
      errors.push(`${city.city}: HTTP ${httpCode}`);
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/locations/[state]/[city]', status, 200, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 6: City pages - Anti-Doorway content (sample)
test('6. City pages have Anti-Doorway content', async ({ page }) => {
  const start = Date.now();
  const cities = getCityPages().slice(0, 3);
  if (cities.length === 0) return;

  const errors: string[] = [];

  for (const city of cities) {
    const stateSlug = city.stateCode === 'CA' ? 'california' : 'florida';
    const citySlug = city.slug || `${city.city.toLowerCase().replace(/\s+/g, '-')}`;
    const url = `/locations/${stateSlug}/${citySlug}`;

    const response = await page.goto(`${BASE_URL}${url}`, { waitUntil: 'networkidle' });
    if (response?.status() !== 200) continue;

    const pageText = await page.textContent('body');
    if (!pageText) continue;

    // Check for local facts
    const hasLandmarks = city.landmarks && city.landmarks.some(l => pageText.toLowerCase().includes(l.toLowerCase()));
    const hasHighways = city.majorHighways && city.majorHighways.some(h => pageText.includes(h));
    const hasCounty = city.county && pageText.includes(city.county);

    const localFactsCount = [hasLandmarks, hasHighways, hasCounty].filter(Boolean).length;
    if (localFactsCount < 1) {
      errors.push(`${city.city}: No local facts (landmarks/highways/county)`);
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Anti-Doorway Content', status, 200, errors, Date.now() - start);
  // Don't fail hard on this - content quality issue
});

// Test 7: Navigation links work
test('7. Navigation & internal links', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Check header nav
  const header = page.locator('header, nav').first();
  const hasNav = await header.isVisible().catch(() => false);
  if (!hasNav) errors.push('No header/nav found');

  // Check footer
  const footer = page.locator('footer').first();
  const hasFooter = await footer.isVisible().catch(() => false);
  if (!hasFooter) errors.push('No footer found');

  // Test a few key links
  const testLinks = ['/', '/services', '/locations', '/about', '/contact'];
  let brokenLinks: string[] = [];

  for (const link of testLinks) {
    const response = await page.goto(`${BASE_URL}${link}`, { waitUntil: 'networkidle' });
    if (response?.status() === 404) {
      brokenLinks.push(link);
    }
  }

  if (brokenLinks.length > 0) {
    errors.push(`Broken links: ${brokenLinks.join(', ')}`);
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Navigation & Links', status, 200, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 8: Mobile responsiveness
test('8. Mobile responsiveness', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Check main content is visible
  const main = page.locator('main, [role="main"]').first();
  const visible = await main.isVisible().catch(() => false);
  if (!visible) errors.push('Main content not visible on mobile');

  // Check for mobile menu button
  const menuBtn = page.locator('[aria-label*="menu"], .mobile-menu-toggle').first();
  const hasMobileMenu = await menuBtn.isVisible().catch(() => false);
  // This is just informational
  if (hasMobileMenu) console.log('Mobile menu button present');

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Mobile Responsiveness', status, 200, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 9: SEO basics
test('9. SEO Meta Tags', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  const urls = ['/', '/services', '/locations'];

  for (const url of urls) {
    await page.goto(`${BASE_URL}${url}`, { waitUntil: 'networkidle' });

    const title = await page.title();
    if (!title || title.length < 20) {
      errors.push(`${url}: Title too short`);
    } else if (title.length > 70) {
      errors.push(`${url}: Title too long (${title.length} chars)`);
    }

    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    if (!metaDesc || metaDesc.length < 80) {
      errors.push(`${url}: Meta description missing or too short`);
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('SEO Meta Tags', status, 200, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Test 10: Schema markup
test('10. Schema Markup Validation', async ({ page }) => {
  const start = Date.now();
  const errors: string[] = [];

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  const schemas = page.locator('script[type="application/ld+json"]');
  const count = await schemas.count();
  if (count === 0) {
    errors.push('No JSON-LD schema found');
  } else {
    console.log(`Found ${count} schema(s)`);
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Schema Markup', status, 200, errors, Date.now() - start);
  expect(errors).toHaveLength(0);
});

// Final report
test.afterAll(() => {
  console.log('\n========================================');
  console.log('PLAYWRIGHT TEST REPORT');
  console.log('========================================\n');

  const passed = results.filter(r => r.status === 'PASS').length;
  const failed = results.filter(r => r.status === 'FAIL').length;
  const total = results.length;

  console.log(`Total Tests: ${total}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}\n`);

  if (failed > 0) {
    console.log('FAILED TESTS:');
    results.filter(r => r.status === 'FAIL').forEach(test => {
      console.log(`\n  ${test.page} (HTTP ${test.httpCode})`);
      test.errors.forEach(err => console.log(`    - ${err}`));
    });
  }

  console.log('\n\nPASSED TESTS:');
  results.filter(r => r.status === 'PASS').forEach(test => {
    console.log(`  ${test.page} (${test.time}ms)`);
  });

  console.log('\n========================================');
  console.log(`STATUS: ${failed === 0 ? 'READY FOR DEPLOYMENT' : 'NEEDS FIXES'}`);
  console.log('========================================\n');
});
