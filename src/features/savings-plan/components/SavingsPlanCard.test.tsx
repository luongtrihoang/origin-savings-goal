import { beforeEach, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { SavingsPlanCard } from './SavingsPlanCard';

const goal = { title: 'Buy a house', iconUrl: 'data:,' };

beforeEach(async () => {
  await render(<SavingsPlanCard goal={goal} currentMonth={new Date(2026, 11, 31)} />);
});

const monthlyAmount = page.getByRole('status');

it('[R3] recalculates when either input changes', async () => {
  await expect.element(monthlyAmount).toHaveTextContent('$520.83');
  await page.getByRole('textbox', { name: 'Total amount' }).fill('4900');
  await expect.element(monthlyAmount).toHaveTextContent('$102.08');
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect.element(monthlyAmount).toHaveTextContent('$100');
});

it('[R8] writes the plan out as a sentence', async () => {
  await expect
    .element(page.getByText(/You’re planning/))
    .toHaveTextContent(
      'You’re planning 48 monthly deposits to reach your $25,000 goal by December 2030.',
    );
});

it('[R9] summarises the plan in a modal on Confirm', async () => {
  await page.getByRole('button', { name: 'Confirm' }).click();
  const dialog = page.getByRole('dialog', { name: 'Your saving goal is set' });
  for (const text of ['Buy a house', '$25,000', 'December 2030', '48', '$520.83']) {
    await expect.element(dialog.getByText(text, { exact: true })).toBeVisible();
  }
});

it('[R10] does not confirm an empty amount', async () => {
  await page.getByRole('textbox', { name: 'Total amount' }).clear();
  await expect.element(page.getByRole('button', { name: 'Confirm' })).toBeDisabled();
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
});
