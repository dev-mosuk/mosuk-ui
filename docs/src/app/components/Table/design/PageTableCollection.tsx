'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import {
  type PageTableRow,
  PageTableColumnsConstants,
  PageTableRowsConstants,
} from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableCollection() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='collection' className='scroll-mt-14'>
        Collection
      </Typography>

      <Demo>
        <PageTableCollectionPreview />
        <PageTableCollectionCode />
      </Demo>
    </Section>
  );
}

function PageTableCollectionPreview() {
  // 0. Данные
  const columns = [...PageTableColumnsConstants];
  const rows = [...PageTableRowsConstants] as PageTableRow[];

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Динамическая коллекция'>
            <Table.Header columns={columns}>
              {(column) => (
                <Table.Header.Column
                  isRowHeader={column.isRowHeader}
                >
                  {column.name}
                </Table.Header.Column>
              )}
            </Table.Header>
            <Table.Body items={rows}>
              {(row) => (
                <Table.Body.Row>
                  <Table.Body.Row.Collection items={columns}>
                    {(column) => (
                      <Table.Body.Row.Cell>
                        {row[column.id as keyof PageTableRow]}
                      </Table.Body.Row.Cell>
                    )}
                  </Table.Body.Row.Collection>
                </Table.Body.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableCollectionCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Динамическая коллекция'>
          <Table.Header columns={columns}>
            {(column) => (
              <Table.Header.Column isRowHeader={column.isRowHeader}>
                {column.name}
              </Table.Header.Column>
            )}
          </Table.Header>
          <Table.Body items={rows}>
            {(row) => (
              <Table.Body.Row>
                <Table.Body.Row.Collection items={columns}>
                  {(column) => (
                    <Table.Body.Row.Cell>{row[column.id]}</Table.Body.Row.Cell>
                  )}
                </Table.Body.Row.Collection>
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
