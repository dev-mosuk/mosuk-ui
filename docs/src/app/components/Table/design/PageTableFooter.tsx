'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableFooter() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='footer' className='scroll-mt-14'>
        Footer
      </Typography>

      <Demo>
        <PageTableFooterPreview />
        <PageTableFooterCode />
      </Demo>
    </Section>
  );
}

function PageTableFooterPreview() {
  // 0. Данные
  const rows = PageTableRowsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Таблица с футером'>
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

        <Table.Footer>
          <Typography type='p4' variant='tertiary'>
            {`1–${rows.length} из ${rows.length} результатов`}
          </Typography>
        </Table.Footer>
      </Table>
    </Demo.Preview>
  );
}

function PageTableFooterCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Таблица с футером'>
          <Table.Header>
            <Table.Header.Column isRowHeader>Name</Table.Header.Column>
            <Table.Header.Column>Role</Table.Header.Column>
          </Table.Header>
          <Table.Body>{/* rows */}</Table.Body>
        </Table.Content>
      </Table.Scroll>

      <Table.Footer>
        <Typography type='p4' variant='tertiary'>
          1–4 из 8 результатов
        </Typography>
      </Table.Footer>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
