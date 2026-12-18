'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageKanbanBoard from '@/app/components/Kanban/design/PageKanbanBoard';
import { PageKanbanTasksConstants } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import usePageKanban from '@/app/components/Kanban/hooks/usePageKanban.hook';
import classNames from 'classnames';
import { Kanban, useKanban } from '@mosuk/ui/components/Kanban';
import { useCallback } from 'react';

type PageKanbanMainProps = {
  code: string;
};

export default function PageKanbanMain(props: PageKanbanMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='kanban' className='scroll-mt-14'>
        Kanban
      </Typography>

      <Demo>
        <PageKanbanMainPreview />
        <PageKanbanMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageKanbanMainPreview() {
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

function PageKanbanMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
