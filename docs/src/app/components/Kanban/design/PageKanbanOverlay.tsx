'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageKanbanBoard from '@/app/components/Kanban/design/PageKanbanBoard';
import { PageKanbanTasksConstants } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import usePageKanban from '@/app/components/Kanban/hooks/usePageKanban.hook';
import classNames from 'classnames';
import { Kanban } from '@mosuk/ui/components/Kanban';

export default function PageKanbanOverlay() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='overlay' className='scroll-mt-14'>
        Overlay
      </Typography>

      <Demo>
        <PageKanbanOverlayPreview />
        <PageKanbanOverlayCode />
      </Demo>
    </Section>
  );
}

function PageKanbanOverlayPreview() {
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
        overlayClassName={classNames('rotate-1')}
        overlayCardClassName={classNames(
          'border-2 border-primary/40',
          'shadow-lg ring-2 ring-primary/20',
          'font-semibold',
        )}
        className={classNames('w-full max-w-4xl')}
      />
    </Demo.Preview>
  );
}

function PageKanbanOverlayCode() {
  // 0. Данные
  const code = `
const resolveTitle = (id: string) =>
  tasks.find((task) => task.id === id)?.title ?? id;

<Kanban kanban={kanban} hasPlaceholder>
  …
  <Kanban.Overlay className={classNames('rotate-1')}>
    {({ value }) => (
      <Kanban.Card value={String(value)} className={classNames('shadow-lg ring-2 ring-primary/20')}>
        {resolveTitle(String(value))}
      </Kanban.Card>
    )}
  </Kanban.Overlay>
</Kanban>`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
