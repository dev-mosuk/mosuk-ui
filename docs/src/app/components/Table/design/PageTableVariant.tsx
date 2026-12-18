'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import { PageTableVariantConstants } from '@/app/components/Table/constants/PageTableVariant.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageTableVariantPreview />
        <PageTableVariantCode />
      </Demo>
    </Section>
  );
}

function PageTableVariantPreview() {
  // 0. Данные
  const variants = PageTableVariantConstants;
  const rows = PageTableRowsConstants.slice(0, 2);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-6', 'w-full', 'p-2')}>
      {variants.map((item, index) => (
        <div key={index} className={classNames('flex flex-col gap-2')}>
          <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
            {item.variant}
          </Typography>
          <Table variant={item.variant}>
            <Table.Scroll>
              <Table.Content aria-label={`Variant ${item.variant}`}>
                <Table.Header>
                  <Table.Header.Column isRowHeader>Name</Table.Header.Column>
                  <Table.Header.Column>Role</Table.Header.Column>
                </Table.Header>
                <Table.Body>
                  {rows.map((row, rowIndex) => (
                    <Table.Body.Row key={rowIndex}>
                      <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                      <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
                    </Table.Body.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.Scroll>
          </Table>
        </div>
      ))}
    </Demo.Preview>
  );
}

function PageTableVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Table variant='primary'>
        <Table.Scroll>
          <Table.Content aria-label='Primary'>…</Table.Content>
        </Table.Scroll>
      </Table>
      <Table variant='secondary'>
        <Table.Scroll>
          <Table.Content aria-label='Secondary'>…</Table.Content>
        </Table.Scroll>
      </Table>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
