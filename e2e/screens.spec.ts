import { test } from '@playwright/test';

// Run through `pnpm shots`: writes the pictures to compare with the mockup, asserts nothing.
// 48 months after this date is the "October 2021" of the mockup.
const MOCKUP_TODAY = new Date(2017, 9, 15);

test('screens', async ({ page }, { project }) => {
  await page.clock.setFixedTime(MOCKUP_TODAY);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `artifacts/${project.name}.png` });
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.screenshot({ path: `artifacts/${project.name}-confirmed.png` });
});
