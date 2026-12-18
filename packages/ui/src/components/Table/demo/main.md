```tsx
'use client';

import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

const rows = [
  { name: 'Аня', role: 'Admin', status: 'Active' },
  { name: 'Борис', role: 'Member', status: 'Away' },
];

export default function Example() {
  return (
    <Table className={classNames('w-full')}>
      <Table.Scroll>
        <Table.Content aria-label='Сотрудники'>
          <Table.Header>
            <Table.Header.Column isRowHeader>Name</Table.Header.Column>
            <Table.Header.Column>Role</Table.Header.Column>
            <Table.Header.Column>Status</Table.Header.Column>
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
  );
}
```