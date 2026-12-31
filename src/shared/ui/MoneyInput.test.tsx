import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { MoneyInput } from './MoneyInput';

type HostProps = { initial: string; onChange: (value: string) => void };

const Host = ({ initial, onChange }: HostProps) => {
  const [value, setValue] = useState(initial);
  const handleChange = (next: string) => {
    onChange(next);
    setValue(next);
  };
  return <MoneyInput aria-label="Amount" name="amount" value={value} onChange={handleChange} />;
};

const setup = async (initial = '') => {
  const onChange = vi.fn();
  await render(<Host initial={initial} onChange={onChange} />);
  return { input: page.getByRole('textbox', { name: 'Amount' }), onChange };
};

it('[R2] formats while typing and reports the plain number', async () => {
  const { input, onChange } = await setup();
  await input.click();
  await userEvent.keyboard('3500.45');
  await expect.element(input).toHaveValue('3,500.45');
  expect(onChange).toHaveBeenLastCalledWith('3500.45');
});

it('[R1] ignores letters, minus signs and a third decimal', async () => {
  const { input } = await setup();
  await input.click();
  await userEvent.keyboard('-1a2b.345');
  await expect.element(input).toHaveValue('12.34');
});

it('[R2] keeps the caret in place when a separator is added before it', async () => {
  const { input } = await setup('1234');
  await input.click();
  await userEvent.keyboard('{Home}{ArrowRight}99');
  await expect.element(input).toHaveValue('199,234');
});

it('stops at the largest amount that fits the layout', async () => {
  const { input } = await setup();
  await input.click();
  await userEvent.keyboard('9999999999.99');
  await expect.element(input).toHaveValue('999,999,999.99');
});

it.each([
  ['3500.4', '3,500.40'],
  ['007.5', '7.50'],
  ['007', '7'],
  ['.5', '0.50'],
  ['.', ''],
])('[R2] tidies "%s" into "%s" on leaving the field', async (typed, shown) => {
  const { input } = await setup();
  await input.click();
  await userEvent.keyboard(`${typed}{Tab}`);
  await expect.element(input).toHaveValue(shown);
});

it('takes the focus from a click on the dollar sign', async () => {
  const { input } = await setup();
  const box = input.element().parentElement as HTMLElement;
  await userEvent.click(box, { position: { x: 20, y: 28 } });
  await expect.element(input).toHaveFocus();
});
