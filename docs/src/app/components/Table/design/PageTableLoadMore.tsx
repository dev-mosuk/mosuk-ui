'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { type PageTableRow, PageTableRowsConstants } from '@/app/components/Table/constants/PageTableRows.constant';
import classNames from 'classnames';
import { LoaderCircle } from 'lucide-react';
import { Table } from '@mosuk/ui/components/Table';
import { useState } from 'react';

export default function PageTableLoadMore() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='load-more' className='scroll-mt-14'>
        Load more
      </Typography>

      <Demo>
        <PageTableLoadMorePreview />
        <PageTableLoadMoreCode />
      </Demo>
    </Section>
  );
}

function PageTableLoadMorePreview() {
  // 0. Состояние
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [rows, setRows] = useState<PageTableRow[]>([
    ...PageTableRowsConstants.slice(0, 2),
  ]);

  // 1. Обработчики
  const onLoadMore = () => {
    if (isLoading || page >= 2) return;

    setIsLoading(true);
    window.setTimeout(() => {
      setRows([...PageTableRowsConstants]);
      setPage(2);
      setIsLoading(false);
    }, 600);
  };

  // 2. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Подгрузка строк'>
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
              {page < 2 && (
                <Table.Body.LoadMore isLoading={isLoading} onLoadMore={onLoadMore}>
                  <Table.Body.LoadMore.Content>
                    <LoaderCircle
                      strokeWidth={1.5}
                      className={classNames('animate-spin', 'size-4')}
                    />
                  </Table.Body.LoadMore.Content>
                </Table.Body.LoadMore>
              )}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableLoadMoreCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Подгрузка строк'>
          <Table.Header>
            <Table.Header.Column isRowHeader>Name</Table.Header.Column>
            <Table.Header.Column>Role</Table.Header.Column>
          </Table.Header>
          <Table.Body>
            {/* rows */}
            <Table.Body.LoadMore isLoading={isLoading} onLoadMore={onLoadMore}>
              <Table.Body.LoadMore.Content>
                <LoaderCircle strokeWidth={1.5} className='animate-spin' />
              </Table.Body.LoadMore.Content>
            </Table.Body.LoadMore>
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
