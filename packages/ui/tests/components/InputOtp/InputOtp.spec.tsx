/**
 * @vitest-environment jsdom
 */
import { InputOtp } from '@/components/InputOtp';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function FourDigitOtp({ isDisabled }: { isDisabled?: boolean }) {
  return (
    <InputOtp length={4} isDisabled={isDisabled}>
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
    </InputOtp>
  );
}

describe('InputOtp', () => {
  it('рендерит поля для кода', () => {
    render(<FourDigitOtp />);

    expect(screen.getAllByRole('textbox')).toHaveLength(4);
  });

  it('принимает ввод в первое поле', async () => {
    const user = userEvent.setup();

    render(<FourDigitOtp />);

    const [first] = screen.getAllByRole('textbox');

    await user.type(first, '7');

    expect((first as HTMLInputElement).value).toBe('7');
  });

  it('не принимает ввод при isDisabled', async () => {
    const user = userEvent.setup();

    render(<FourDigitOtp isDisabled />);

    const [first] = screen.getAllByRole('textbox') as HTMLInputElement[];

    expect(first.disabled).toBe(true);

    await user.type(first, '1');

    expect(first.value).toBe('');
  });
});