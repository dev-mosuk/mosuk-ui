/**
 * @vitest-environment jsdom
 */
import { Fieldset } from '@/components/Fieldset';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('Fieldset', () => {
  it('рендерит группу полей с подписью', () => {
    render(
      <Fieldset>
        <Fieldset.Field>
          <Fieldset.Field.Label>Email</Fieldset.Field.Label>
          <Fieldset.Field.Input placeholder="name@mosuk.ru" />
        </Fieldset.Field>
      </Fieldset>,
    );

    expect(screen.getByText('Email')).toBeTruthy();
    expect(screen.getByPlaceholderText('name@mosuk.ru')).toBeTruthy();
  });

  it('прокидывает isDisabled на fieldset', () => {
    render(
      <Fieldset isDisabled>
        <Fieldset.Field>
          <Fieldset.Field.Label>Поле</Fieldset.Field.Label>
          <Fieldset.Field.Input />
        </Fieldset.Field>
      </Fieldset>,
    );

    const fieldset = screen.getByRole('group');

    expect((fieldset as HTMLFieldSetElement).disabled).toBe(true);
  });

  it('позволяет вводить текст в поле', async () => {
    const user = userEvent.setup();

    render(
      <Fieldset>
        <Fieldset.Field>
          <Fieldset.Field.Label>Имя</Fieldset.Field.Label>
          <Fieldset.Field.Input placeholder="Введите имя" />
        </Fieldset.Field>
      </Fieldset>,
    );

    const input = screen.getByPlaceholderText('Введите имя');

    await user.type(input, 'Анна');

    expect((input as HTMLInputElement).value).toBe('Анна');
  });
});