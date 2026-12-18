'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { type PageTableRow, PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';
import { useMemo, useState } from 'react';

export default function PageTableSortable() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='sortable' className='scroll-mt-14'>
        Sortable
      </Typography>

      <Demo>
        <PageTableSortablePreview />
        <PageTableSortableCode />
      </Demo>
    </Section>
  );
}

type SortDescriptor = {
  column: string | number;
  direction: 'ascending' | 'descending';
};

function PageTableSortablePreview() {
  // 0. Состояние
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  // 1. Данные
  const rows = useMemo(() => {
    const items = [...PageTableRowsConstants] as PageTableRow[];
    const column = String(sortDescriptor.column) as keyof PageTableRow;

    return items.sort((a, b) => {
      const first = String(a[column] ?? '');
      const second = String(b[column] ?? '');
      const cmp = first.localeCompare(second);
      return sortDescriptor.direction === 'descending' ? -cmp : cmp;
    });
  }, [sortDescriptor]);

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content
            aria-label='Сортировка'
            sortDescriptor={sortDescriptor}
            onSortChange={setSortDescriptor}
          >
            <Table.Header>
              <Table.Header.Column id='name' isRowHeader isSortable>
                {({ sortDirection }) => (
                  <Table.Header.Column.Sortable sortDirection={sortDirection}>
                    Name
                  </Table.Header.Column.Sortable>
                )}
              </Table.Header.Column>
              <Table.Header.Column id='role' isSortable>
                {({ sortDirection }) => (
                  <Table.Header.Column.Sortable sortDirection={sortDirection}>
                    Role
                  </Table.Header.Column.Sortable>
                )}
              </Table.Header.Column>
              <Table.Header.Column id='status' isSortable>
                {({ sortDirection }) => (
                  <Table.Header.Column.Sortable sortDirection={sortDirection}>
                    Status
                  </Table.Header.Column.Sortable>
                )}
              </Table.Header.Column>
            </Table.Header>
            <Table.Body>
              {rows.map((row, index) => (
                <Table.Body.Row key={index}>
                  <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.status}</Table.Body.Row.Cell>
                </Table.Body.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableSortableCode() {
  // 0. Данные
  const code = `
type SortDescriptor = {
  column: string | number;
  direction: 'ascending' | 'descending';
};

export function Example() {
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  return (
    <Table>
      <Table.Scroll>
        <Table.Content
          aria-label='Сортировка'
          sortDescriptor={sortDescriptor}
          onSortChange={setSortDescriptor}
        >
          <Table.Header>
            <Table.Header.Column id='name' isRowHeader isSortable>
              {({ sortDirection }) => (
                <Table.Header.Column.Sortable sortDirection={sortDirection}>
                  Name
                </Table.Header.Column.Sortable>
              )}
            </Table.Header.Column>
          </Table.Header>
          <Table.Body>{/* rows */}</Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
