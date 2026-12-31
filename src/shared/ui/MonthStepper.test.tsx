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
