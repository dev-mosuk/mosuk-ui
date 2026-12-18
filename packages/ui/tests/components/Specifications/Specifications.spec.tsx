/**
 * @vitest-environment jsdom
 */
import { Specifications } from '@/components/Specifications';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

function renderSpecifications() {
  return render(
    <Specifications aria-label="Характеристики">
      <Specifications.Item>
        <Specifications.Item.Term>Цвет</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>Чёрный</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>,
  );
}

describe('Specifications', () => {
  it('рендерит список характеристик', () => {
    renderSpecifications();

    expect(screen.getByLabelText('Характеристики')).toBeTruthy();
    expect(screen.getByText('Цвет')).toBeTruthy();
    expect(screen.getByText('Чёрный')).toBeTruthy();
  });

  it('отражает aria-label на корне', () => {
    render(
      <Specifications aria-label="Параметры товара">
        <Specifications.Item>
          <Specifications.Item.Term>Вес</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>1 кг</Specifications.Item.Value>
        </Specifications.Item>
      </Specifications>,
    );

    expect(screen.getByLabelText('Параметры товара')).toBeTruthy();
  });

  it('рендерит несколько пунктов', () => {
    render(
      <Specifications>
        <Specifications.Item>
          <Specifications.Item.Term>Размер</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>M</Specifications.Item.Value>
        </Specifications.Item>
        <Specifications.Item>
          <Specifications.Item.Term>Материал</Specifications.Item.Term>
          <Specifications.Item.Separator />
          <Specifications.Item.Value>Хлопок</Specifications.Item.Value>
        </Specifications.Item>
      </Specifications>,
    );

    expect(screen.getByText('Размер')).toBeTruthy();
    expect(screen.getByText('Материал')).toBeTruthy();
  });
});