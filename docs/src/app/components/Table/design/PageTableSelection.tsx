'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableSelection() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='selection' className='scroll-mt-14'>
        Selection
      </Typography>

      <Demo>
        <PageTableSelectionPreview />
        <PageTableSelectionCode />
      </Demo>
    </Section>
  );
}

function PageTableSelectionPreview() {
  // 0. Данные
  const rows = PageTableRowsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Выбор строк' selectionMode='multiple'>
            <Table.Header>
              <Table.Header.Column isRowHeader>Name</Table.Header.Column>
              <Table.Header.Column>Role</Table.Header.Column>
              <Table.Header.Column>Status</Table.Header.Column>
            </Table.Header>
            <Table.Body items={[...rows]}>
              {(row) => (
                <Table.Body.Row>
                  <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.status}</Table.Body.Row.Cell>
                </Table.Body.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableSelectionCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Выбор строк' selectionMode='multiple'>
          <Table.Header>
            <Table.Header.Column isRowHeader>Name</Table.Header.Column>
            <Table.Header.Column>Role</Table.Header.Column>
          </Table.Header>
          <Table.Body items={rows}>
            {(row) => (
              <Table.Body.Row>
                <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
              </Table.Body.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
