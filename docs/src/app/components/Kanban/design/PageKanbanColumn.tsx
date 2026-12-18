'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageKanbanBoard from '@/app/components/Kanban/design/PageKanbanBoard';
import { PageKanbanTasksConstants } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import usePageKanban from '@/app/components/Kanban/hooks/usePageKanban.hook';
import classNames from 'classnames';
import { Kanban } from '@mosuk/ui/components/Kanban';

export default function PageKanbanColumn() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='column' className='scroll-mt-14'>
        Column
      </Typography>

      <Demo>
        <PageKanbanColumnPreview />
        <PageKanbanColumnCode />
      </Demo>
    </Section>
  );
}

function PageKanbanColumnPreview() {
  // 0. Состояние
  const kanban = usePageKanban(
    PageKanbanTasksConstants,
  );

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex items-start justify-center',
        'h-80',
        'p-4',
        'overflow-x-auto',
      )}
    >
      <PageKanbanBoard
        kanban={kanban}
        emphasizeColumnHeader
        className={classNames('w-full max-w-4xl')}
      />
    </Demo.Preview>
  );
}

function PageKanbanColumnCode() {
  // 0. Данные
  const code = `
<Kanban.Column>
  <Kanban.Column.Header>
    <span className="flex-1 font-medium">В работе</span>
    <Kanban.Column.Header.Count>{items.length}</Kanban.Column.Header.Count>
    <Kanban.Column.Header.Actions>
      <button type="button" aria-label="Действия">…</button>
    </Kanban.Column.Header.Actions>
  </Kanban.Column.Header>

  <Kanban.Column.Body>
    <Kanban.CardList columnId="doing" items={itemIds}>
      …
    </Kanban.CardList>
  </Kanban.Column.Body>
</Kanban.Column>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
