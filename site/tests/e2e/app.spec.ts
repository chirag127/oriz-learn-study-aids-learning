import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const TOOL_ROUTES = [
  '/learn/ncert/',
  '/learn/flashcards/',
  '/learn/mock-tests/',
  '/learn/explainers/',
  '/learn/short-answer/',
  '/learn/ai-tutor/',
  '/learn/timer/',
  '/learn/grades/',
  '/learn/progress/',
] as const;

const CLASS_ROUTES = Array.from({ length: 12 }, (_, i) => `/learn/ncert/class-${i + 1}/`);

const EXPLAINER_ROUTES = [
  '/learn/explainers/class-10-science-chemical-reactions/',
  '/learn/explainers/class-10-science-acids-bases-salts/',
  '/learn/explainers/class-10-science-electricity/',
  '/learn/explainers/class-10-maths-real-numbers/',
  '/learn/explainers/class-10-maths-arithmetic-progressions/',
  '/learn/explainers/class-12-physics-electric-charges-and-fields/',
];

const ALL_ROUTES = ['/learn/', ...TOOL_ROUTES, ...CLASS_ROUTES, ...EXPLAINER_ROUTES, '/learn/privacy/'];

async function expectNoSeriousViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const severe = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(severe.map((v) => `${v.impact} ${v.id}: ${v.nodes.length}`)).toEqual([]);
}

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

for (const route of ALL_ROUTES) {
  test(`smoke: ${route} loads cleanly and passes axe`, async ({ page }) => {
    const errors = trackErrors(page);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://oriz.in${route}`);

    if ((TOOL_ROUTES as readonly string[]).includes(route)) {
      const types = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent ?? '{}')['@type'] as string));
      expect(types).toEqual(expect.arrayContaining(['WebApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']));
    }

    await expectNoSeriousViolations(page);
    expect(errors).toEqual([]);
  });
}

test('smoke: unknown route renders 404 page cleanly', async ({ page }) => {
  const errors = trackErrors(page);
  const response = await page.goto('/learn/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await expectNoSeriousViolations(page);
  expect(errors.filter((e) => !e.includes('404'))).toEqual([]);
});

test('flow: flashcards reveal and grade, mock test scores, rubric checks', async ({ page }) => {
  await page.goto('/learn/flashcards/');
  await page.getByRole('button', { name: /Show answer/ }).click();
  await page.getByRole('button', { name: 'Good' }).click();

  await page.goto('/learn/mock-tests/');
  await page.getByRole('button', { name: 'Start test' }).click();
  await page.getByRole('button', { name: 'Submit test' }).click();
  await expect(page.getByTestId('score')).toContainText('Score:');

  await page.goto('/learn/short-answer/');
  await page
    .getByLabel('Your answer')
    .fill('Cleaning removes the carbonate layer so magnesium burns in oxygen.');
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByTestId('rubric-score')).toContainText('100%');
});
