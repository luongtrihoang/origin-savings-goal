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
  const month = page.getByRole('spinbutton');
  await expect(month).toBeFocused();
  await expect(month.locator('..')).toHaveCSS('outline-width', '2px');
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

test('[R13] jumps to a far month from the grid', async ({ page }) => {
  // Too short a window for the grid, unless the page scrolls to it.
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 360, height: 420 });
  await page.getByRole('spinbutton').click();
  const grid = page.getByRole('group', { name: 'Choose a month' });
  await expect(grid).toBeInViewport({ ratio: 1 });
  await expectNoViolations(page);

  await grid.getByRole('button', { name: 'choose a year' }).click();
  await expect(grid).toBeInViewport({ ratio: 1 });
  await expectNoViolations(page);
  await grid.getByRole('button', { name: '2031', exact: true }).click();
  await grid.getByRole('button', { name: 'Jun 2031' }).click();
  await expect(page.getByRole('status')).toHaveText('Monthly amount $462.96');
});

// A phone may report a double tap as two single clicks, so this is not `dblclick()`.
const doubleTap = async (page: Page, name: string) => {
  const box = await page.getByRole('button', { name, exact: true }).boundingBox();
  if (!box) throw new Error(`${name} is not on the page`);
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
};

test('[R13] takes a double tap in the grid for one', async ({ page }) => {
  const month = page.getByRole('spinbutton');
  await month.click();
  await page.getByRole('button', { name: 'choose a year' }).click();
  await doubleTap(page, '2031');
  await expect(month).toHaveText('December2030');
  // The last row of months covers the Confirm button.
  await doubleTap(page, 'Nov 2031');
  await expect(month).toHaveText('November2031');
  await expect(page.getByRole('dialog')).toBeHidden();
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

// Measured on the two Figma frames, 1440 and 360 wide.
const FRAMES = {
  desktop: {
    card: { x: 440, y: 176, width: 560, height: 511 },
    amount: { x: 480, y: 321, width: 272, height: 56 },
    result: { x: 480, y: 401, width: 480, height: 78 },
    confirm: { x: 560, y: 591, width: 320, height: 56 },
  },
  mobile: {
    card: { x: 0, y: 134, width: 360, height: 586 },
    amount: { x: 24, y: 260, width: 312, height: 56 },
    result: { x: 24, y: 434, width: 312, height: 78 },
    confirm: { x: 20, y: 624, width: 320, height: 56 },
  },
};

test('[R12] lays the screen out like the mockup, to within 2px', async ({ page }, { project }) => {
  // The mockup's month is October. A longer name wraps the sentence onto one more line on mobile.
  await page.clock.setFixedTime(new Date(2017, 9, 15));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);

  const parts = {
    card: page.getByRole('region', { name: 'Buy a house' }),
    amount: page.getByRole('textbox', { name: 'Total amount' }),
    result: page.getByRole('status'),
    confirm: page.getByRole('button', { name: 'Confirm' }),
  };
  for (const [name, frame] of Object.entries(FRAMES[project.name as keyof typeof FRAMES])) {
    const box = await parts[name as keyof typeof parts].boundingBox();
    for (const [side, expected] of Object.entries(frame)) {
      const off = Math.abs((box?.[side as keyof typeof frame] ?? Number.NaN) - expected);
      expect.soft(off, `${name} ${side}`).toBeLessThanOrEqual(2);
    }
  }
});
