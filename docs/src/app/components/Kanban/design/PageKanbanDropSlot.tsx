'use client';

import { useDndContext } from '@dnd-kit/core';
import classNames from 'classnames';
import { Kanban } from '@mosuk/ui/components/Kanban';

export type PageKanbanDropSlotProps = {
  columnId: string;
  beforeId?: string;
  isEnd?: boolean;
};

export default function PageKanbanDropSlot({
  columnId,
  beforeId,
  isEnd,
}: PageKanbanDropSlotProps) {
  // 0. Контекст dnd
  const { over, active } = useDndContext();

  // 1. Активность индикатора
  const isActive = (() => {
    if (!active || !over) {
      return false;
    }

    const overId = String(over.id);

    if (isEnd) {
      return overId === columnId;
    }

    if (beforeId) {
      return overId === beforeId;
    }

    return false;
  })();

  // 2. Рендер
  return (
    <Kanban.DropIndicator
      className={classNames(isEnd && '-mt-0.5')}
      isActive={isActive}
    />
  );
}
