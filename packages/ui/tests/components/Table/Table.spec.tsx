/**
 * @vitest-environment jsdom
 */
import { Table } from '@/components/Table';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const rows = [
  { name: 'Аня', role: 'Admin' },
  { name: 'Борис', role: 'Member' },
];

function renderTable() {
  return render(
    <Table>
      <Table.Scroll>
        <Table.Content aria-label="Сотрудники">
          <Table.Header>
            <Table.Header.Column isRowHeader>Имя</Table.Header.Column>
            <Table.Header.Column>Роль</Table.Header.Column>
          </Table.Header>
          <Table.Body>
            {rows.map((row) => (
              <Table.Body.Row key={row.name}>
                <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
              </Table.Body.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>,
  );
}

describe('Table', () => {
  it('рендерит таблицу с данными', () => {
    renderTable();

    expect(screen.getByRole('grid', { name: 'Сотрудники' })).toBeTruthy();
    expect(screen.getByText('Аня')).toBeTruthy();
    expect(screen.getByText('Member')).toBeTruthy();
  });

  it('отражает variant на корневом data-атрибуте', () => {
    const { container } = render(
      <Table variant="secondary">
        <Table.Scroll>
          <Table.Content aria-label="Пустая">
            <Table.Header>
              <Table.Header.Column>Колонка</Table.Header.Column>
            </Table.Header>
            <Table.Body />
          </Table.Content>
        </Table.Scroll>
      </Table>,
    );

    expect(container.querySelector('[data-variant="secondary"]')).toBeTruthy();
  });

  it('рендерит заголовки колонок', () => {
    renderTable();

    expect(screen.getByText('Имя')).toBeTruthy();
    expect(screen.getByText('Роль')).toBeTruthy();
  });
});