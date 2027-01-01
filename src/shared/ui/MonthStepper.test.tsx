import { useState } from 'react';
import { expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { MonthStepper } from './MonthStepper';

const january = new Date(2027, 0, 1);

const Host = ({ initial }: { initial: Date }) => {
  const [month, setMonth] = useState(initial);
  return (
    <>
      <p>Outside</p>
      <label htmlFor="month">Reach goal by</label>
      <MonthStepper id="month" name="reachDate" value={month} min={january} onChange={setMonth} />
    </>
  );
};

const setup = async (initial = january) => {
  const { container } = await render(<Host initial={initial} />);
  return {
    month: page.getByRole('spinbutton', { name: 'Reach goal by' }),
    previous: page.getByRole('button', { name: 'Previous month' }),
    next: page.getByRole('button', { name: 'Next month' }),
    grid: page.getByRole('group', { name: 'Choose a month' }),
    yearButton: page.getByRole('button', { name: /choose a year/ }),
    formValue: () => container.querySelector<HTMLInputElement>('[name=reachDate]')?.value,
  };
};

it('[R5] moves month by month with the arrow buttons, across a year', async () => {
  const { month, previous, next, formValue } = await setup(new Date(2027, 11, 1));
  await next.click();
  await expect.element(month).toHaveTextContent('January2028');
  expect(formValue()).toBe('2028-01');
  await previous.click();
  await expect.element(month).toHaveTextContent('December2027');
});

it('[R6] moves with the Left and Right keys once focused', async () => {
  const { month } = await setup();
  await userEvent.keyboard('{Tab}');
  await expect.element(month).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}');
  await expect.element(month).toHaveTextContent('February2027');
});

it('takes Up and Down like any spinbutton', async () => {
  const { month } = await setup();
  await userEvent.keyboard('{Tab}{ArrowUp}{ArrowUp}{ArrowDown}');
  await expect.element(month).toHaveTextContent('February2027');
});

it('says the month and year to a screen reader', async () => {
  const { month } = await setup();
  await expect.element(month).toHaveAttribute('aria-valuetext', 'January 2027');
  await userEvent.keyboard('{Tab}{ArrowRight}{ArrowRight}');
  await expect.element(month).toHaveAttribute('aria-valuetext', 'March 2027');
  await expect.element(month).toHaveAttribute('aria-valuenow', '2');
});

it.each(['Alt', 'Control', 'Meta'])('leaves %s with an arrow to the browser', async (modifier) => {
  const { month } = await setup();
  await userEvent.keyboard(`{Tab}{${modifier}>}{ArrowRight}{/${modifier}}`);
  await expect.element(month).toHaveTextContent('January2027');
});

it('[R4] stops at the first allowed month', async () => {
  const { month, previous } = await setup();
  await expect.element(previous).toHaveAttribute('aria-disabled', 'true');
  await userEvent.keyboard('{Tab}{ArrowLeft}');
  await expect.element(month).toHaveTextContent('January2027');
});

it('[R6] keeps the keys working after a click reaches the first month', async () => {
  const { month, previous } = await setup(new Date(2027, 1, 1));
  await previous.click();
  await expect.element(previous).toHaveAttribute('aria-disabled', 'true');
  await previous.click({ force: true });
  await userEvent.keyboard('{ArrowRight}');
  await expect.element(month).toHaveTextContent('February2027');
});

it('moves a year with Page Up and Page Down, and stops at the first allowed month', async () => {
  const { month } = await setup(new Date(2027, 4, 1));
  await userEvent.keyboard('{Tab}{PageUp}');
  await expect.element(month).toHaveTextContent('May2028');
  await userEvent.keyboard('{PageDown}{PageDown}');
  await expect.element(month).toHaveTextContent('January2027');
});

it('[R13] picks a month of another year from the grid', async () => {
  const { month, grid, formValue } = await setup(new Date(2031, 0, 1));
  await month.click();
  await expect.element(grid.getByRole('button', { pressed: true })).toHaveTextContent('Jan');
  await grid.getByRole('button', { name: 'Previous year' }).click();
  await grid.getByRole('button', { name: 'Aug 2030' }).click();
  await expect.element(month).toHaveTextContent('August2030');
  expect(formValue()).toBe('2030-08');
  await expect.element(grid).not.toBeInTheDocument();
  await expect.element(month).toHaveFocus();
});

it('[R13] picks the year from a list, then the month', async () => {
  const { month, grid, yearButton, formValue } = await setup(new Date(2031, 0, 1));
  await month.click();
  await yearButton.click();
  await expect.element(grid.getByRole('button', { pressed: true })).toHaveTextContent('2031');
  await grid.getByRole('button', { name: '2036' }).click();
  await expect.element(month).toHaveTextContent('January2031');
  await grid.getByRole('button', { name: 'Jun 2036' }).click();
  await expect.element(month).toHaveTextContent('June2036');
  expect(formValue()).toBe('2036-06');
  await expect.element(grid).not.toBeInTheDocument();
  await expect.element(month).toHaveFocus();
});

it('[R13] moves twelve years at a time, and keeps the year when none is picked', async () => {
  const { month, grid, yearButton } = await setup(new Date(2031, 0, 1));
  await month.click();
  await yearButton.click();
  await expect.element(yearButton).toHaveTextContent('2027 – 2038');
  await grid.getByRole('button', { name: 'Previous 12 years' }).click({ force: true });
  await expect.element(yearButton).toHaveTextContent('2027 – 2038');
  await grid.getByRole('button', { name: 'Next 12 years' }).click();
  await expect.element(yearButton).toHaveTextContent('2039 – 2050');
  await yearButton.click();
  await expect.element(grid.getByRole('button', { name: 'Jan 2031', pressed: true })).toBeVisible();
});

it('[R13] lists the years around the one on show, not around the value', async () => {
  const { month, grid, yearButton } = await setup(new Date(2038, 0, 1));
  await month.click();
  await grid.getByRole('button', { name: 'Next year' }).click();
  await yearButton.click();
  await expect.element(yearButton).toHaveTextContent('2039 – 2050');
});

it('[R13] takes a double click for one', async () => {
  const { month, grid, yearButton } = await setup(new Date(2031, 0, 1));
  await month.click();
  await yearButton.click();
  await grid.getByRole('button', { name: '2036' }).dblClick();
  await expect.element(grid.getByRole('button', { name: 'Jan 2036' })).toBeVisible();
  await expect.element(month).toHaveTextContent('January2031');
  await grid.getByRole('button', { name: 'Jun 2036' }).dblClick();
  await expect.element(month).toHaveTextContent('June2036');
  await expect.element(month).toHaveFocus();
});

it('[R13] takes a later click in the same place for a new one', async () => {
  const { month, grid, yearButton } = await setup(new Date(2031, 0, 1));
  await month.click();
  await yearButton.click();
  await grid.getByRole('button', { name: '2036' }).click();
  await new Promise((resolve) => setTimeout(resolve, 600));
  await grid.getByRole('button', { name: 'Oct 2036' }).click();
  await expect.element(month).toHaveTextContent('October2036');
});

it('[R13] offers no month before the first allowed one', async () => {
  const may = new Date(2027, 4, 1);
  const { container } = await render(
    <MonthStepper id="month" name="reachDate" value={may} min={may} onChange={() => {}} />,
  );
  await page.getByRole('spinbutton').click();
  const past = page.getByRole('button', { name: 'Apr 2027' });
  await expect.element(past).toHaveAttribute('aria-disabled', 'true');
  await past.click({ force: true });
  await page.getByRole('button', { name: 'Previous year' }).click({ force: true });
  await expect.element(page.getByRole('button', { name: 'May 2027' })).toBeVisible();
  await page.getByRole('button', { name: /choose a year/ }).click();
  await page.getByRole('button', { name: '2027' }).click();
  await expect.element(past).toHaveAttribute('aria-disabled', 'true');
  expect(container.querySelector<HTMLInputElement>('[name=reachDate]')?.value).toBe('2027-05');
});

it('[R13] keeps the arrows and keys working while the grid is open', async () => {
  const { month, next, grid, yearButton } = await setup(new Date(2027, 10, 1));
  await month.click();
  await next.click();
  await userEvent.keyboard('{ArrowRight}');
  await expect.element(month).toHaveTextContent('January2028');
  const january2028 = grid.getByRole('button', { name: 'Jan 2028', pressed: true });
  await expect.element(january2028).toBeVisible();
  await yearButton.click();
  await userEvent.keyboard('{PageUp}{PageDown}');
  await expect.element(january2028).toBeVisible();
});

it.each([
  ['the month again', () => page.getByRole('spinbutton').click()],
  ['outside', () => page.getByText('Outside').click()],
  // What an iPhone sends for a tap on a blank part of the page: a press, and no change of focus.
  [
    'a press that moves no focus',
    async () => document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })),
  ],
  ['Escape', () => userEvent.keyboard('{Escape}')],
  ['Enter', () => userEvent.keyboard('{Enter}')],
  ['Tab', () => userEvent.keyboard('{Tab}')],
])('[R13] closes the grid with %s', async (_, close) => {
  const { month, grid } = await setup();
  await month.click();
  await expect.element(grid).toBeVisible();
  await close();
  await expect.element(grid).not.toBeInTheDocument();
  await expect.element(month).toHaveTextContent('January2027');
});
