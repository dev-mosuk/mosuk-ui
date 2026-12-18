'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableResizable() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='resizable' className='scroll-mt-14'>
        Resizable
      </Typography>

      <Demo>
        <PageTableResizablePreview />
        <PageTableResizableCode />
      </Demo>
    </Section>
  );
}

function PageTableResizablePreview() {
  // 0. Данные
  const rows = PageTableRowsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll isResizable>
          <Table.Content aria-label='Ресайз колонок'>
            <Table.Header>
              <Table.Header.Column isRowHeader defaultWidth={180} minWidth={120}>
                Name
                <Table.Header.Column.Resizer />
              </Table.Header.Column>
              <Table.Header.Column defaultWidth={140} minWidth={100}>
                Role
                <Table.Header.Column.Resizer />
              </Table.Header.Column>
              <Table.Header.Column defaultWidth={140} minWidth={100}>
                Status
                <Table.Header.Column.Resizer />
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

function PageTableResizableCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll isResizable>
        <Table.Content aria-label='Ресайз колонок'>
          <Table.Header>
            <Table.Header.Column isRowHeader defaultWidth={180} minWidth={120}>
              Name
              <Table.Header.Column.Resizer />
            </Table.Header.Column>
            <Table.Header.Column defaultWidth={140} minWidth={100}>
              Role
              <Table.Header.Column.Resizer />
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
