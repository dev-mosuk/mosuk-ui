'use client';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import classNames from 'classnames';
import React, { useContext, useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  KanbanCardListContext,
  KanbanRootContext,
} from '@/components/Kanban/contexts/Kanban.context';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanCardListOwnProps = {
  ref?: Ref<HTMLDivElement>;
  columnId: string;
  items: string[];
  children?: ReactNode;
};

export type KanbanCardListProps = KanbanCardListOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref' | 'children'>;

export function KanbanCardList({
  ref,
  columnId,
  items,
  className,
  children,
  ...rest
}: KanbanCardListProps) {
  const rootContext = useContext(KanbanRootContext);

  if (!rootContext) {
    throw new Error('Kanban.CardList must be used within Kanban');
  }

  const { activeId, overId, findColumnId } = rootContext;
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  const setRefs = (node: HTMLDivElement | null) => {
    setNodeRef(node);

    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const isColumnOver =
    isOver ||
    (overId != null &&
      (String(overId) === columnId || findColumnId(overId) === columnId)) ||
    (activeId != null && findColumnId(activeId) === columnId && isOver);

  const listContextValue = useMemo(() => ({ columnId }), [columnId]);

  return (
    <KanbanCardListContext.Provider value={listContextValue}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <div
          {...rest}
          ref={setRefs}
          data-column={columnId}
          data-over={isColumnOver || undefined}
          className={classNames(
            'mosuk-kanban-card-list',
            styles.cardList,
            className,
          )}
        >
          {children}
        </div>
      </SortableContext>
    </KanbanCardListContext.Provider>
  );
}
