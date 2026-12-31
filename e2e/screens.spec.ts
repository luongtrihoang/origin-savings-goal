import { test } from '@playwright/test';

// Run through `pnpm shots`: writes the pictures to compare with the mockup, asserts nothing.
test('screens', async ({ page }, { project }) => {
  test.skip(!process.env.SHOTS, 'only for pnpm shots');
  await page.clock.setFixedTime(new Date(2026, 11, 31));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `artifacts/${project.name}.png` });
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.screenshot({ path: `artifacts/${project.name}-confirmed.png` });
});
