'use client';

import PageKanbanColumnCards from '@/app/components/Kanban/design/PageKanbanColumnCards';
import { PageKanbanColumnsConstants } from '@/app/components/Kanban/constants/PageKanbanColumns.constant';
import type { PageKanbanTask } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import classNames from 'classnames';
import { MoreHorizontal } from 'lucide-react';
import { Kanban, type UseKanbanReturn } from '@mosuk/ui/components/Kanban';

export type PageKanbanBoardProps = {
  kanban: UseKanbanReturn<PageKanbanTask>;
  showHandle?: boolean;
  hasPlaceholder?: boolean;
  emphasizeColumnHeader?: boolean;
  emptyColumnIds?: string[];
  overlayClassName?: string;
  overlayCardClassName?: string;
  className?: string;
};

export default function PageKanbanBoard({
  kanban,
  showHandle = false,
  hasPlaceholder = true,
  emphasizeColumnHeader = false,
  emptyColumnIds = [],
  overlayClassName,
  overlayCardClassName,
  className,
}: PageKanbanBoardProps) {
  // 0. Обработчики
  const resolveTitle = (id: string) =>
    kanban.value.find((task) => task.id === id)?.title ?? id;

  // 1. Рендер
  return (
    <Kanban
      kanban={kanban}
      hasPlaceholder={hasPlaceholder}
      className={className}
    >
      {PageKanbanColumnsConstants.map((column, index) => {
        const items = kanban.getItemsByColumnId(column.id);
        const forceEmpty = emptyColumnIds.includes(column.id);

        return (
          <Kanban.Column key={index}>
            <Kanban.Column.Header
              className={classNames(
                emphasizeColumnHeader && 'ring-1 ring-primary/20 rounded-xl',
              )}
            >
              <span className={classNames('flex-1 font-medium text-sm')}>
                {column.label}
              </span>

              <Kanban.Column.Header.Count>
                {forceEmpty ? 0 : items.length}
              </Kanban.Column.Header.Count>

              <Kanban.Column.Header.Actions>
                <button
                  type='button'
                  aria-label='Действия колонки'
                  className={classNames(
                    'inline-flex items-center justify-center',
                    'rounded-md',
                    'p-1',
                    'text-zinc-500',
                    'hover:bg-zinc-200/80',
                  )}
                >
                  <MoreHorizontal size={16} strokeWidth={2} />
                </button>
              </Kanban.Column.Header.Actions>
            </Kanban.Column.Header>

            <Kanban.Column.Body>
              <PageKanbanColumnCards
                columnId={column.id}
                items={forceEmpty ? [] : items}
                showHandle={showHandle}
                showEmpty={forceEmpty || items.length === 0}
              />
            </Kanban.Column.Body>
          </Kanban.Column>
        );
      })}

      <Kanban.Overlay className={overlayClassName}>
        {({ value }) => (
          <Kanban.Card value={String(value)} className={overlayCardClassName}>
            <span className={classNames('font-medium')}>
              {resolveTitle(String(value))}
            </span>
          </Kanban.Card>
        )}
      </Kanban.Overlay>
    </Kanban>
  );
}
