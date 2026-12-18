'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Table } from '@mosuk/ui/components/Table';

export default function PageTableEmpty() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='empty' className='scroll-mt-14'>
        Empty
      </Typography>

      <Demo>
        <PageTableEmptyPreview />
        <PageTableEmptyCode />
      </Demo>
    </Section>
  );
}

function PageTableEmptyPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'p-2')}>
      <Table>
        <Table.Scroll>
          <Table.Content aria-label='Пустая таблица'>
            <Table.Header>
              <Table.Header.Column isRowHeader>Name</Table.Header.Column>
              <Table.Header.Column>Role</Table.Header.Column>
              <Table.Header.Column>Status</Table.Header.Column>
            </Table.Header>
            <Table.Body
              items={[]}
              renderEmptyState={() => (
                <Empty className={classNames('w-full', 'py-8')}>
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>Нет результатов</Empty.Subject>
                  <Empty.Comment>Измените фильтр или добавьте запись.</Empty.Comment>
                </Empty>
              )}
            >
              {() => null}
            </Table.Body>
          </Table.Content>
        </Table.Scroll>
      </Table>
    </Demo.Preview>
  );
}

function PageTableEmptyCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Table>
      <Table.Scroll>
        <Table.Content aria-label='Пустая таблица'>
          <Table.Header>
            <Table.Header.Column isRowHeader>Name</Table.Header.Column>
            <Table.Header.Column>Role</Table.Header.Column>
          </Table.Header>
          <Table.Body
            items={[]}
            renderEmptyState={() => (
              <Empty>
                <Empty.Icon>
                  <Inbox strokeWidth={2} />
                </Empty.Icon>
                <Empty.Subject>Нет результатов</Empty.Subject>
              </Empty>
            )}
          >
            {() => null}
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
