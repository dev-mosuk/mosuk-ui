'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableVirtualizationConstants } from '@/app/components/Table/constants/PageTableVirtualization.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';
import {
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

export default function PageTableVirtualization() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='virtualization' className='scroll-mt-14'>
        Virtualization
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Для тысяч строк в памяти оберните Table в Virtualizer из
        @mosuk/ui/components/virtualizer. Для пагинации с сервера и Table.Body.LoadMore
        виртуализация не нужна.
      </Typography>

      <Demo>
        <PageTableVirtualizationPreview />
        <PageTableVirtualizationCode />
      </Demo>
    </Section>
  );
}

function PageTableVirtualizationPreview() {
  // 0. Данные
  const rows = PageTableVirtualizationConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Virtualizer
        layout={TableLayout}
        layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
      >
        <Table data-virtualized>
          <Table.Scroll>
            <Table.Content
              aria-label='Виртуализированная таблица'
              className={classNames(
                'h-[300px]',
                'min-w-[640px]',
                'overflow-auto',
              )}
            >
              <Table.Header className={classNames('h-full', 'w-full')}>
                <Table.Header.Column isRowHeader id='name' minWidth={160}>
                  Name
                </Table.Header.Column>
                <Table.Header.Column id='role' minWidth={180}>
                  Role
                </Table.Header.Column>
                <Table.Header.Column id='email' minWidth={220}>
                  Email
                </Table.Header.Column>
              </Table.Header>
              <Table.Body items={rows}>
                {(item) => (
                  <Table.Body.Row
                    style={{ width: 'inherit', height: 'inherit' }}
                  >
                    <Table.Body.Row.Cell>{item.name}</Table.Body.Row.Cell>
                    <Table.Body.Row.Cell>{item.role}</Table.Body.Row.Cell>
                    <Table.Body.Row.Cell>{item.email}</Table.Body.Row.Cell>
                  </Table.Body.Row>
                )}
              </Table.Body>
            </Table.Content>
          </Table.Scroll>
        </Table>
      </Virtualizer>
    </Demo.Preview>
  );
}

function PageTableVirtualizationCode() {
  // 0. Данные
  const code = `
const rows = buildRows(1000);

export function Example() {
  return (
    <Virtualizer
      layout={TableLayout}
      layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
    >
      <Table data-virtualized>
        <Table.Scroll>
          <Table.Content
            aria-label='Виртуализированная таблица'
            className='h-[300px] min-w-[640px] overflow-auto'
          >
            <Table.Header className='h-full w-full'>
              <Table.Header.Column isRowHeader id='name' minWidth={160}>
                Name
              </Table.Header.Column>
              <Table.Header.Column id='role' minWidth={180}>
                Role
              </Table.Header.Column>
            </Table.Header>
            <Table.Body items={rows}>
              {(item) => (
                <Table.Body.Row style={{ width: 'inherit', height: 'inherit' }}>
                  <Table.Body.Row.Cell>{item.name}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{item.role}</Table.Body.Row.Cell>
                </Table.Body.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Virtualizer>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
