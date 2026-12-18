'use client';

import PageKanbanDropSlot from '@/app/components/Kanban/design/PageKanbanDropSlot';
import type { PageKanbanTask } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import classNames from 'classnames';
import { GripVertical } from 'lucide-react';
import { Kanban } from '@mosuk/ui/components/Kanban';
import { Fragment } from 'react';

export type PageKanbanColumnCardsProps = {
  columnId: string;
  items: PageKanbanTask[];
  showHandle?: boolean;
  showEmpty?: boolean;
  emptyLabel?: string;
};

export default function PageKanbanColumnCards({
  columnId,
  items,
  showHandle = false,
  showEmpty = true,
  emptyLabel = 'Перетащите карточку сюда',
}: PageKanbanColumnCardsProps) {
  // 0. Данные
  const itemIds = items.map((task) => task.id);

  // 1. Рендер
  return (
    <Kanban.CardList columnId={columnId} items={itemIds}>
      {items.length === 0 && showEmpty ? (
        <Kanban.Empty>{emptyLabel}</Kanban.Empty>
      ) : (
        <>
          {items.map((task, index) => (
            <Fragment key={index}>
              <PageKanbanDropSlot
                columnId={columnId}
                beforeId={task.id}
              />

              <Kanban.Card value={task.id}>
                <div
                  className={classNames(
                    'flex items-start gap-2',
                    showHandle && 'items-center',
                  )}
                >
                  {showHandle ? (
                    <Kanban.Card.Handle
                      className={classNames(
                        'rounded-md p-0.5',
                        'hover:bg-zinc-200/80',
                      )}
                    >
                      <GripVertical size={14} strokeWidth={2} />
                    </Kanban.Card.Handle>
                  ) : null}

                  <span className={classNames('flex-1 select-text')}>
                    {task.title}
                  </span>
                </div>
              </Kanban.Card>
            </Fragment>
          ))}

          <PageKanbanDropSlot
            columnId={columnId}
            isEnd
          />
        </>
      )}
    </Kanban.CardList>
  );
}
