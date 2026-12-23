import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://images.unsplash.com/**', route => route.fulfill({
    status: 200,
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 32 24"><rect width="32" height="24" fill="#183b38"/></svg>',
  }));
});

const routes = [
  { path: '/', heading: "Built forwhat's next." },
  { path: '/about', heading: 'Built onpractical expertise.' },
  { path: '/gallery', heading: 'Work madeto matter.' },
  { path: '/contact', heading: "Let's talk aboutyour project." },
];

async function openRoute(page: import('@playwright/test').Page, path: string): Promise<void> {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
}

test('each route has page-specific content and the shared shell', async ({ page }) => {
  for (const route of routes) {
    await openRoute(page, route.path);
    await expect(page.locator('main h1')).toHaveText(route.heading);
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await expect(page.locator('footer.site-footer')).toBeVisible();
    await expect(page).toHaveTitle(/Pathrock/);
  }
});

test('desktop navigation opens each independent page and restores scroll to top', async ({ page }) => {
  await openRoute(page, '/');
  for (const [label, path] of [['About', '/about'], ['Gallery', '/gallery'], ['Contact', '/contact'], ['Home', '/']]) {
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`${path === '/' ? '/$' : `${path}$`}`));
    await expect(page.locator('main h1')).toBeVisible();
  }

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.locator('footer .brand').click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('mobile menu opens, routes to the selected page, and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await openRoute(page, '/');
  const openButton = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(openButton).toBeVisible();
  await openButton.click();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Gallery' }).click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(page.locator('main h1')).toHaveText('Work madeto matter.');
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('company gallery and leadership use the supplied local images', async ({ page, request }) => {
  const assets = [
    '/images/company/project-under-construction.jpg',
    '/images/company/residential-building.jpg',
    '/images/company/high-rise-construction.jpg',
    '/images/company/timber-frame-home.jpg',
    '/images/company/patrick-wambugu-wangeci.jpg',
    '/images/company/joseph-mureithi-wangechi.jpg',
    '/images/company/kibanya-julius.jpg',
    '/images/company/zachary-karechu-muthumbi.jpg',
  ];
  for (const asset of assets) {
    const response = await request.get(asset);
    expect(response.ok(), `${asset} should load`).toBeTruthy();
    expect(response.headers()['content-type']).toContain('image/jpeg');
  }

  await openRoute(page, '/gallery');
  await expect(page.locator('.gallery-card')).toHaveCount(4);
  await openRoute(page, '/about');
  await expect(page.locator('.team-card')).toHaveCount(4);
  for (const person of ['Patrick Wambugu Wangeci', 'Joseph Mureithi Wangechi', 'Kibanya Julius', 'Zachary Karechu Muthumbi']) {
    await expect(page.getByText(person)).toBeVisible();
  }
});

test('contact actions use the profile phone numbers and email', async ({ page }) => {
  await openRoute(page, '/contact');
  for (const number of ['+254722723490', '+254720962656', '+254735962656']) {
    await expect(page.locator(`.contact-details a[href="tel:${number}"]`)).toBeVisible();
  }
  await expect(page.locator('.contact-details a[href="mailto:pathrockbuildersltd@gmail.com"]')).toBeVisible();
  await expect(page.getByText('Njengi Plaza')).toBeVisible();
});

test('layouts have no horizontal overflow at phone, tablet, and desktop widths', async ({ page }) => {
  for (const width of [320, 375, 600, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/about', '/gallery', '/contact']) {
      await openRoute(page, path);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
        bodyFont: Number.parseFloat(getComputedStyle(document.body).fontSize),
        overflow: [...document.querySelectorAll('body *')]
          .map(element => {
            const rect = element.getBoundingClientRect();
            return { tag: element.tagName, className: typeof element.className === 'string' ? element.className : '', left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) };
          })
          .filter(element => element.right > document.documentElement.clientWidth + 1 || element.left < -1)
          .slice(0, 6),
      }));
      expect(dimensions.content, `${path} overflows at ${width}px: ${JSON.stringify(dimensions.overflow)}`).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.bodyFont, `${path} body copy is too small at ${width}px`).toBeGreaterThanOrEqual(14);
    }
  }
});

test('home hero retains the specified background photograph', async ({ page }) => {
  await openRoute(page, '/');
  const background = await page.locator('.hero-photo').evaluate(element => getComputedStyle(element).backgroundImage);
  expect(background).toContain('photo-1541976590-713941681591');
});

test('pages render without browser runtime or console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const route of routes) {
    await openRoute(page, route.path);
    await expect(page.locator('main h1')).toBeVisible();
  }
  expect(errors).toEqual([]);
});
