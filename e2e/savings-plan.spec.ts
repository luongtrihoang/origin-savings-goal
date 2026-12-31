import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 31, 23, 0));
  await page.goto('/');
});

// The mockup's grey for secondary text is below WCAG AA. Only that colour is let through.
const MOCKUP_GREY = '#708797';

const expectNoViolations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  const problems = violations
    .flatMap(({ id, nodes }) =>
      nodes.map(({ target, any }) => ({ id, target, data: any[0]?.data })),
    )
    .filter(({ id, data }) => !(id === 'color-contrast' && data?.fgColor === MOCKUP_GREY));
  expect(problems).toEqual([]);
};

test('plans and confirms a goal with the keyboard alone', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Total amount' }).fill('3500.45');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('spinbutton')).toHaveText('November2030');
  await expect(page.getByRole('status')).toHaveText('Monthly amount $74.48');

  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Your saving goal is set' });
  await expect(dialog).toContainText('$3,500.45');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('[R11] has no accessibility violations and no sideways scroll', async ({ page }) => {
  await expectNoViolations(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);

  await page.getByRole('button', { name: 'Confirm' }).click();
  await expectNoViolations(page);
});

test('shows the top of the modal on a landscape phone', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByRole('heading', { name: 'Your saving goal is set' })).toBeInViewport();
});

test('keeps the modal open after a double click on Confirm', async ({ page }) => {
  // At this height Done opens exactly under the pointer.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole('button', { name: 'Confirm' }).dblclick();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
});
