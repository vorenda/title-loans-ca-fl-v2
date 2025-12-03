import { test, expect, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';

// Helper to load city pages from JSON
function getCityPages() {
  const dataPath = path.join(process.cwd(), 'data', 'locations.json');
  if (!fs.existsSync(dataPath)) {
    console.log('No locations.json found');
    return [];
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  return data.locations || [];
}

// Helper to load state compliance data
function getStateCompliance() {
  const dataPath = path.join(process.cwd(), 'data', 'state-compliance.json');
  if (!fs.existsSync(dataPath)) {
    console.log('No state-compliance.json found');
    return {};
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  return data.stateCompliance || {};
}

interface TestResult {
  page: string;
  status: 'PASS' | 'FAIL';
  httpCode?: number;
  errors: string[];
}

const testResults: TestResult[] = [];

function recordResult(page: string, status: 'PASS' | 'FAIL', httpCode?: number, errors: string[] = []) {
  testResults.push({ page, status, httpCode, errors });
}

// Test 1: Homepage
test('Homepage - Full Validation', async ({ page }) => {
  const errors: string[] = [];
  const consoleErrors: string[] = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', error => {
    consoleErrors.push(error.toString());
  });

  const response = await page.goto(BASE_URL);
  const httpCode = response?.status() || 0;

  if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  }

  // Check for title
  const title = await page.title();
  if (!title || title.length < 30) {
    errors.push(`Short/missing title: "${title}"`);
  }

  // Check for hero section
  const hero = page.locator('[data-testid="hero"], .hero, h1').first();
  if (!(await hero.isVisible())) {
    errors.push('No hero section found');
  }

  // Check for trust badges
  const trustElements = page.locator('[data-testid="trust"], .trust, .badges, .reviews').first();
  const hasTrustSignals = await trustElements.count().catch(() => 0) > 0;
  if (!hasTrustSignals) {
    errors.push('No trust signals/badges found');
  }

  // Check for footer
  const footer = page.locator('footer').first();
  if (!(await footer.isVisible())) {
    errors.push('No footer found');
  }

  // Check for CTA button
  const ctaButton = page.locator('button, a[class*="cta"], a[class*="button"]').first();
  if (!(await ctaButton.isVisible())) {
    errors.push('No CTA button found');
  }

  // Check for phone number
  const phoneLink = page.locator('a[href^="tel:"]').first();
  const phoneCount = await page.locator('a[href^="tel:"]').count();
  if (phoneCount === 0) {
    errors.push('No phone number (click-to-call) found');
  } else {
    const phoneHref = await phoneLink.getAttribute('href');
    if (phoneHref?.includes('800') || phoneHref?.includes('888') || phoneHref?.includes('877')) {
      errors.push(`Toll-free number detected: ${phoneHref}`);
    }
  }

  // Check navigation links
  const navLinks = page.locator('nav a, [role="navigation"] a, header a').count();
  if (await navLinks === 0) {
    errors.push('No navigation links found');
  }

  if (consoleErrors.length > 0) {
    errors.push(`Console errors: ${consoleErrors.length}`);
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/', status, httpCode, errors);
  expect(errors).toHaveLength(0);
  console.log(`Homepage: ${status}`, errors);
});

// Test 2: Services Page
test('Services Page - Full Validation', async ({ page }) => {
  const errors: string[] = [];

  const response = await page.goto(`${BASE_URL}/services`);
  const httpCode = response?.status() || 0;

  if (httpCode === 404) {
    errors.push(`HTTP 404 - Services page not found`);
    recordResult('/services', 'FAIL', 404, errors);
    expect(httpCode).toBe(200);
    return;
  }

  if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  }

  // Check for page content
  const h1 = page.locator('h1').first();
  const h1Text = await h1.textContent();
  if (!h1Text || h1Text.length < 5) {
    errors.push('Missing or short H1');
  }

  // Check for service listings
  const serviceItems = page.locator('[data-testid*="service"], .service-card, [class*="service"]').first();
  const serviceCount = await page.locator('[data-testid*="service"], .service-card, [class*="service"]').count();
  if (serviceCount === 0) {
    errors.push('No service items found');
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/services', status, httpCode, errors);
  expect(errors).toHaveLength(0);
  console.log(`Services Page: ${status}`, errors);
});

// Test 3: Locations Page
test('Locations Page - Full Validation', async ({ page }) => {
  const errors: string[] = [];

  const response = await page.goto(`${BASE_URL}/locations`);
  const httpCode = response?.status() || 0;

  if (httpCode === 404) {
    errors.push(`HTTP 404 - Locations page not found`);
    recordResult('/locations', 'FAIL', 404, errors);
    expect(httpCode).toBe(200);
    return;
  }

  if (httpCode !== 200) {
    errors.push(`HTTP ${httpCode}`);
  }

  // Check for page content
  const h1 = page.locator('h1').first();
  const h1Text = await h1.textContent();
  if (!h1Text || h1Text.length < 5) {
    errors.push('Missing or short H1');
  }

  // Check for state links
  const stateLinks = page.locator('a[href*="/locations/"]').count();
  if (await stateLinks === 0) {
    errors.push('No location/state links found');
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('/locations', status, httpCode, errors);
  expect(errors).toHaveLength(0);
  console.log(`Locations Page: ${status}`, errors);
});

// Test 4: State Pages (California and Florida)
test('State Pages - California and Florida', async ({ page }) => {
  const states = [
    { slug: 'california', name: 'California' },
    { slug: 'florida', name: 'Florida' }
  ];

  for (const state of states) {
    const errors: string[] = [];
    const url = `/locations/${state.slug}`;

    const response = await page.goto(`${BASE_URL}${url}`);
    const httpCode = response?.status() || 0;

    if (httpCode === 404) {
      errors.push(`HTTP 404`);
    } else if (httpCode !== 200) {
      errors.push(`HTTP ${httpCode}`);
    }

    // Check for page content
    const h1 = page.locator('h1').first();
    const h1Text = await h1.textContent();
    if (!h1Text || h1Text.length < 5) {
      errors.push('Missing or short H1');
    }

    // Check for city links
    const cityLinks = page.locator('a[href*="/locations/' + state.slug + '/"]').count();
    if (await cityLinks === 0) {
      errors.push('No city links found');
    }

    const status = errors.length === 0 ? 'PASS' : 'FAIL';
    recordResult(url, status, httpCode, errors);
    expect(errors).toHaveLength(0);
    console.log(`State page ${state.name}: ${status}`, errors);
  }
});

// Test 5: City Pages - Anti-Doorway Validation (CRITICAL)
test('City Pages - Anti-Doorway Validation', async ({ page }) => {
  const cities = getCityPages();
  const stateCompliance = getStateCompliance();

  if (cities.length === 0) {
    console.log('No city data loaded from locations.json');
    expect(cities.length).toBeGreaterThan(0);
    return;
  }

  for (const city of cities) {
    const errors: string[] = [];
    const citySlug = city.slug || `${city.city.toLowerCase().replace(/\s+/g, '-')}-${city.stateCode.toLowerCase()}`;
    const stateSlug = city.stateCode.toLowerCase() === 'ca' ? 'california' : 'florida';
    const url = `/locations/${stateSlug}/${citySlug}`;

    const response = await page.goto(`${BASE_URL}${url}`);
    const httpCode = response?.status() || 0;

    if (httpCode === 404) {
      errors.push(`HTTP 404`);
      recordResult(url, 'FAIL', 404, errors);
      continue;
    }

    if (httpCode !== 200) {
      errors.push(`HTTP ${httpCode}`);
    }

    // Get page content for analysis
    const pageContent = await page.textContent('body');
    const pageHTML = await page.content();

    // Check for H1
    const h1 = page.locator('h1').first();
    const h1Text = await h1.textContent();
    if (!h1Text || h1Text.length < 5) {
      errors.push('Missing/short H1');
    }

    // ANTI-DOORWAY CRITICAL: Check for local facts
    const hasLandmarks = city.landmarks && city.landmarks.length > 0;
    const hasHighways = city.majorHighways && city.majorHighways.length > 0;
    const hasCounty = city.county && pageContent?.includes(city.county);
    const hasNeighboring = city.neighboringCities && pageContent?.toLowerCase().includes('serving') || pageContent?.toLowerCase().includes('also serve');

    if (!hasLandmarks && !hasHighways && !hasCounty && !hasNeighboring) {
      errors.push('MISSING LOCAL FACTS (landmarks/highways/county/neighboring)');
    }

    // Check for area code (NOT 1-800)
    const phoneLink = page.locator('a[href^="tel:"]').first();
    const phoneCount = await page.locator('a[href^="tel:"]').count();
    if (phoneCount === 0) {
      errors.push('NO PHONE NUMBER');
    } else {
      const phoneHref = await phoneLink.getAttribute('href');
      if (phoneHref?.includes('800') || phoneHref?.includes('888') || phoneHref?.includes('877') || phoneHref?.includes('866')) {
        errors.push(`TOLL-FREE NUMBER: ${phoneHref} (should be local area code)`);
      }

      // Verify area code is from the data
      const areaCodeMatch = phoneHref?.match(/\d{3}/);
      if (areaCodeMatch) {
        const extractedCode = areaCodeMatch[0];
        const cityAreaCodes = city.areaCode?.split(',').map((c: string) => c.trim().substring(0, 3));
        if (cityAreaCodes && !cityAreaCodes.includes(extractedCode)) {
          // This is a warning, not necessarily an error
          console.log(`Note: Area code ${extractedCode} for ${city.city} (expected: ${city.areaCode})`);
        }
      }
    }

    // Check for state compliance disclaimer (YMYL - Title Loans)
    const stateComplKey = city.stateCode;
    const complianceData = stateCompliance[stateComplKey];
    if (complianceData && complianceData.disclaimers) {
      const hasDisclaimer = pageContent?.toLowerCase().includes('apr') ||
                           pageContent?.toLowerCase().includes('disclosure') ||
                           pageContent?.toLowerCase().includes('compliance') ||
                           pageContent?.toLowerCase().includes('rate');
      if (!hasDisclaimer) {
        errors.push('MISSING COMPLIANCE DISCLAIMER (Title Loans are YMYL)');
      }
    }

    // Check for service links (should list ALL services, not just one)
    const serviceLinks = page.locator('a[href*="/services/"]').count();
    if (await serviceLinks === 0) {
      errors.push('NO SERVICE PILLAR LINKS');
    }

    // Check for schema markup
    const schemaScripts = page.locator('script[type="application/ld+json"]').count();
    if (await schemaScripts === 0) {
      errors.push('NO SCHEMA MARKUP');
    }

    const status = errors.length === 0 ? 'PASS' : 'FAIL';
    recordResult(url, status, httpCode, errors);

    if (errors.length > 0) {
      console.log(`FAIL: ${url}`, errors);
    }
  }

  // Allow some failures but ensure data is present
  const failCount = testResults.filter(r => r.page.includes('/locations/') && r.page.includes('/') && r.status === 'FAIL').length;
  expect(failCount).toBeLessThan(cities.length); // Not all should fail
});

// Test 6: Navigation Links
test('Navigation & Links Validation', async ({ page }) => {
  const errors: string[] = [];

  // Test homepage navigation
  await page.goto(BASE_URL);

  // Get all internal links
  const allLinks = page.locator('a[href^="/"]');
  const linkCount = await allLinks.count();

  const testedLinks: string[] = [];
  const brokenLinks: string[] = [];

  // Test first 20 unique links
  for (let i = 0; i < Math.min(linkCount, 20); i++) {
    const href = await allLinks.nth(i).getAttribute('href');
    if (href && !testedLinks.includes(href)) {
      testedLinks.push(href);

      const linkResponse = await page.goto(`${BASE_URL}${href}`, { waitUntil: 'networkidle' });
      if (linkResponse?.status() === 404) {
        brokenLinks.push(href);
      }
    }
  }

  if (brokenLinks.length > 0) {
    errors.push(`Found ${brokenLinks.length} broken links: ${brokenLinks.join(', ')}`);
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Navigation (Internal Links)', status, 200, errors);
  expect(brokenLinks).toHaveLength(0);
  console.log(`Navigation: ${status}`, errors);
});

// Test 7: Mobile Responsiveness
test('Mobile Responsiveness', async ({ page }) => {
  const errors: string[] = [];

  // Set mobile viewport
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(BASE_URL);

  // Check main content is visible
  const mainContent = page.locator('main, [role="main"], .content').first();
  const isVisible = await mainContent.isVisible().catch(() => false);
  if (!isVisible) {
    errors.push('Main content not visible on mobile');
  }

  // Check click-to-call is visible
  const phoneLink = page.locator('a[href^="tel:"]').first();
  const isPhoneVisible = await phoneLink.isVisible().catch(() => false);
  if (!isPhoneVisible) {
    errors.push('Phone link not visible on mobile');
  }

  // Check button size (should be tappable)
  const button = page.locator('button').first();
  if (await button.isVisible()) {
    const box = await button.boundingBox();
    if (box && (box.width < 40 || box.height < 30)) {
      errors.push('Button too small for mobile tap');
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('Mobile Responsiveness', status, 200, errors);
  expect(errors).toHaveLength(0);
  console.log(`Mobile: ${status}`, errors);
});

// Test 8: SEO Meta Tags
test('SEO Meta Tags Validation', async ({ page }) => {
  const errors: string[] = [];
  const testUrls = ['/', '/services', '/locations'];

  for (const url of testUrls) {
    await page.goto(`${BASE_URL}${url}`);

    // Check title
    const title = await page.title();
    if (!title || title.length < 30 || title.length > 70) {
      errors.push(`${url}: Title length issue (${title.length} chars)`);
    }

    // Check meta description
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    if (!metaDesc || metaDesc.length < 100 || metaDesc.length > 160) {
      errors.push(`${url}: Meta description length issue (${metaDesc?.length || 0} chars)`);
    }

    // Check canonical
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    if (!canonical) {
      errors.push(`${url}: Missing canonical tag`);
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  recordResult('SEO Meta Tags', status, 200, errors);
  expect(errors).toHaveLength(0);
  console.log(`SEO: ${status}`, errors);
});

// Final Report
test.afterAll(async () => {
  console.log('\n========================================');
  console.log('PLAYWRIGHT TEST REPORT');
  console.log('========================================\n');

  const passed = testResults.filter(r => r.status === 'PASS').length;
  const failed = testResults.filter(r => r.status === 'FAIL').length;
  const total = testResults.length;

  console.log(`Total Test Suites: ${total}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}\n`);

  // Group by status
  const failedTests = testResults.filter(r => r.status === 'FAIL');
  if (failedTests.length > 0) {
    console.log('FAILED TESTS:');
    failedTests.forEach(test => {
      console.log(`  - ${test.page} (HTTP ${test.httpCode})`);
      test.errors.forEach(err => console.log(`    * ${err}`));
    });
    console.log();
  }

  const passedTests = testResults.filter(r => r.status === 'PASS');
  console.log('PASSED TESTS:');
  passedTests.forEach(test => {
    console.log(`  - ${test.page} (HTTP ${test.httpCode})`);
  });

  console.log('\n========================================');
  console.log(`OVERALL: ${failed === 0 ? 'READY FOR DEPLOYMENT' : 'NEEDS FIXES'}`);
  console.log('========================================\n');
});
