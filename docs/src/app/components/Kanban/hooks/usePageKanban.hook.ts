'use client';

import type { PageKanbanTask } from '@/app/components/Kanban/constants/PageKanbanTasks.constant';
import { useKanban } from '@mosuk/ui/components/Kanban';
import { useCallback } from 'react';

export default function usePageKanban(
  defaultValue: PageKanbanTask[],
) {
  // 0. Хук
  return useKanban<PageKanbanTask>({
    defaultValue,
    getItemValue: useCallback(
      (task: PageKanbanTask) => task.id,
      [],
    ),
    getColumnId: useCallback(
      (task: PageKanbanTask) => task.column,
      [],
    ),
    setColumnId: useCallback(
      (task: PageKanbanTask, columnId: string) => ({
        ...task,
        column: columnId,
      }),
      [],
    ),
  });
}
