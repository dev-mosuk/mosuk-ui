'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageKanbanBoard from '@/app/components/Kanban/design/PageKanbanBoard';
import { PageKanbanTasksConstants } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import usePageKanban from '@/app/components/Kanban/hooks/usePageKanban.hook';
import classNames from 'classnames';
import { Kanban } from '@mosuk/ui/components/Kanban';

export default function PageKanbanEmpty() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='empty' className='scroll-mt-14'>
        Empty
      </Typography>

      <Demo>
        <PageKanbanEmptyPreview />
        <PageKanbanEmptyCode />
      </Demo>
    </Section>
  );
}

function PageKanbanEmptyPreview() {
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
        className={classNames('w-full max-w-4xl')}
      />
    </Demo.Preview>
  );
}

function PageKanbanEmptyCode() {
  // 0. Данные
  const code = `
<Kanban.CardList columnId="todo" items={[]}>
  <Kanban.Empty>Перетащите карточку сюда</Kanban.Empty>
</Kanban.CardList>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
