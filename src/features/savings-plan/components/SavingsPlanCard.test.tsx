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
  await expect.element(monthlyAmount).toHaveTextContent('Monthly amount $520.83');
  await page.getByRole('textbox', { name: 'Total amount' }).fill('4900');
  await expect.element(monthlyAmount).toHaveTextContent('Monthly amount $102.08');
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect.element(monthlyAmount).toHaveTextContent('Monthly amount $100');
});

it('[R8] writes the plan out as a sentence', async () => {
  await expect
    .element(page.getByText(/You’re planning/))
    .toHaveTextContent(
      'You’re planning 48 monthly deposits to reach your $25,000 goal by December 2030.',
    );
});

it('[R4] goes back to next month and no further', async () => {
  await page.getByRole('spinbutton', { name: 'Reach goal by' }).click();
  await userEvent.keyboard('{ArrowLeft>60/}');
  await expect
    .element(page.getByText(/You’re planning/))
    .toHaveTextContent(
      'You’re planning 1 monthly deposit to reach your $25,000 goal by January 2027.',
    );
  await expect
    .element(page.getByRole('button', { name: 'Previous month' }))
    .toHaveAttribute('aria-disabled', 'true');
});

it('[R9] summarises the plan in a modal that Done closes', async () => {
  await page.getByRole('button', { name: 'Confirm' }).click();
  const dialog = page.getByRole('dialog', { name: 'Your saving goal is set' });
  await expect.element(dialog).toBeVisible();

  const texts = (role: 'term' | 'definition') =>
    dialog
      .getByRole(role)
      .elements()
      .map((element) => element.textContent);
  expect(texts('term')).toEqual([
    'Goal',
    'Total amount',
    'Reach goal by',
    'Monthly deposits',
    'Monthly amount',
  ]);
  expect(texts('definition')).toEqual(['Buy a house', '$25,000', 'December 2030', '48', '$520.83']);

  await dialog.getByRole('button', { name: 'Done' }).click();
  await expect.element(dialog).not.toBeInTheDocument();
});

it.each(['', '0', '0.01'])('[R10] does not confirm an amount of "%s"', async (amount) => {
  await page.getByRole('textbox', { name: 'Total amount' }).fill(amount);
  await expect.element(page.getByRole('button', { name: 'Confirm' })).toBeDisabled();
  await userEvent.keyboard('{Enter}');
  await userEvent.keyboard('{Tab}{Enter}');
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
});

it('names the inputs as the brief recommends', () => {
  const form = document.querySelector('form') as HTMLFormElement;
  expect(Object.fromEntries(new FormData(form))).toEqual({
    amount: '25,000',
    reachDate: '2030-12',
  });
});

it('[R13] uses Enter to close the month grid before it confirms anything', async () => {
  await page.getByRole('spinbutton', { name: 'Reach goal by' }).click();
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByRole('group', { name: 'Choose a month' })).not.toBeInTheDocument();
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument();
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByRole('dialog')).toBeVisible();
});

it('focuses each field from its label', async () => {
  await page.getByText('Total amount', { exact: true }).first().click();
  await expect.element(page.getByRole('textbox', { name: 'Total amount' })).toHaveFocus();
  await page.getByText('Reach goal by', { exact: true }).first().click();
  await expect.element(page.getByRole('spinbutton', { name: 'Reach goal by' })).toHaveFocus();
});
