'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

type PageTableMainProps = {
  code: string;
};

export default function PageTableMain(props: PageTableMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='table' className='scroll-mt-14'>
        Table
      </Typography>

      <Demo>
        <PageTableMainPreview />
        <PageTableMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageTableMainPreview() {
  // 0. Данные
  const rows = PageTableRowsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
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
    </Demo.Preview>
  );
}

function PageTableMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
