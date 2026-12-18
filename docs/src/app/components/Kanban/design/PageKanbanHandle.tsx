'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageKanbanBoard from '@/app/components/Kanban/design/PageKanbanBoard';
import { PageKanbanTasksConstants } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import usePageKanban from '@/app/components/Kanban/hooks/usePageKanban.hook';
import classNames from 'classnames';
import { GripVertical } from 'lucide-react';
import { Kanban } from '@mosuk/ui/components/Kanban';

export default function PageKanbanHandle() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='handle' className='scroll-mt-14'>
        Handle
      </Typography>

      <Demo>
        <PageKanbanHandlePreview />
        <PageKanbanHandleCode />
      </Demo>
    </Section>
  );
}

function PageKanbanHandlePreview() {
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
        showHandle
        className={classNames('w-full max-w-4xl')}
      />
    </Demo.Preview>
  );
}

function PageKanbanHandleCode() {
  // 0. Данные
  const code = `
<Kanban.Card value={task.id}>
  <div className={classNames('flex items-center gap-2')}>
    <Kanban.Card.Handle className={classNames('rounded-md p-0.5', 'text-zinc-500')}>
      <GripVertical size={14} strokeWidth={2} />
    </Kanban.Card.Handle>
    <span>{task.title}</span>
  </div>
</Kanban.Card>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
