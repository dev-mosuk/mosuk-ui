'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';
import {
  TableLayout,
  Virtualizer,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';

type PageVirtualizerMainProps = {
  code: string;
};

export default function PageVirtualizerMain(props: PageVirtualizerMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='virtualizer' className='scroll-mt-14'>
        Virtualizer
      </Typography>

      <Demo>
        <PageVirtualizerMainPreview />
        <PageVirtualizerMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

const rows = Array.from({ length: 200 }, (_, index) => ({
  id: String(index),
  name: `Row ${index + 1}`,
  role: index % 2 === 0 ? 'Admin' : 'Member',
}));

function PageVirtualizerMainPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Virtualizer
        layout={TableLayout}
        layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}
      >
        <Table data-virtualized>
          <Table.Scroll>
            <Table.Content
              aria-label='Виртуализированный список'
              className={classNames(
                'h-[280px]',
                'min-w-[420px]',
                'overflow-auto',
              )}
            >
              <Table.Header className={classNames('h-full', 'w-full')}>
                <Table.Header.Column isRowHeader id='name' minWidth={160}>
                  Name
                </Table.Header.Column>
                <Table.Header.Column id='role' minWidth={140}>
                  Role
                </Table.Header.Column>
              </Table.Header>
              <Table.Body items={rows}>
                {(item) => (
                  <Table.Body.Row
                    style={{ width: 'inherit', height: 'inherit' }}
                  >
                    <Table.Body.Row.Cell>{item.name}</Table.Body.Row.Cell>
                    <Table.Body.Row.Cell>{item.role}</Table.Body.Row.Cell>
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

function PageVirtualizerMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
