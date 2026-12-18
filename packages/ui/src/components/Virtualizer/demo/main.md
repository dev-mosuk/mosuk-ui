```tsx
'use client';

import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';
import {
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

const rows = Array.from({ length: 120 }, (_, index) => ({
  id: String(index),
  name: `Row ${index + 1}`,
}));

export default function Example() {
  return (
    <Virtualizer
      layout={TableLayout}
      layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
    >
      <Table data-virtualized>
        <Table.Scroll>
          <Table.Content
            aria-label='Виртуализированный список'
            className={classNames('h-56', 'min-w-80', 'overflow-auto')}
          >
            <Table.Header>
              <Table.Header.Column id='name' isRowHeader>
                Name
              </Table.Header.Column>
            </Table.Header>
            <Table.Body items={rows}>
              {(row) => (
                <Table.Body.Row id={row.id}>
                  <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                </Table.Body.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Virtualizer>
  );
}
```