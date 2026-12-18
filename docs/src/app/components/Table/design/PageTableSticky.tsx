'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTableStickyConstants } from '@/app/components/Table/constants/PageTableSticky.constant';
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableSticky() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='sticky' className='scroll-mt-14'>
        Sticky
      </Typography>

      <Demo>
        <PageTableStickyPreview />
        <PageTableStickyCode />
      </Demo>
    </Section>
  );
}

function PageTableStickyPreview() {
  // 0. Данные
  const rows = PageTableStickyConstants;
  const stickyStart = Table.ENUMS.StickyEdge.Start;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'max-w-sm', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Липкие колонки'>
            <Table.Header isSticky>
              <Table.Header.Column
                isRowHeader
                sticky={stickyStart}
                minWidth={140}
              >
                Name
              </Table.Header.Column>
              <Table.Header.Column minWidth={120}>Role</Table.Header.Column>
              <Table.Header.Column minWidth={140}>Department</Table.Header.Column>
              <Table.Header.Column minWidth={120}>Location</Table.Header.Column>
              <Table.Header.Column minWidth={180}>Email</Table.Header.Column>
              <Table.Header.Column minWidth={200}>Notes</Table.Header.Column>
            </Table.Header>
            <Table.Body>
              {rows.map((row, index) => (
                <Table.Body.Row key={index}>
                  <Table.Body.Row.Cell sticky={stickyStart}>{row.name}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.department}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.location}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.email}</Table.Body.Row.Cell>
                  <Table.Body.Row.Cell>{row.notes}</Table.Body.Row.Cell>
                </Table.Body.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableStickyCode() {
  // 0. Данные
  const code = `
export function Example() {
  const stickyStart = Table.ENUMS.StickyEdge.Start;

  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Липкие колонки'>
          <Table.Header isSticky>
            <Table.Header.Column isRowHeader sticky={stickyStart} minWidth={140}>
              Name
            </Table.Header.Column>
            <Table.Header.Column minWidth={180}>Email</Table.Header.Column>
          </Table.Header>
          <Table.Body>
            <Table.Body.Row>
              <Table.Body.Row.Cell sticky={stickyStart}>Kate Moore</Table.Body.Row.Cell>
              <Table.Body.Row.Cell>kate@example.com</Table.Body.Row.Cell>
            </Table.Body.Row>
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
