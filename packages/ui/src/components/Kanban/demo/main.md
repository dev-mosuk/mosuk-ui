```tsx
'use client';

import classNames from 'classnames';
import { Kanban, useKanban } from '@mosuk/ui/components/Kanban';

type Task = { id: string; title: string; columnId: string };

const seed: Task[] = [
  { id: '1', title: 'Дизайн', columnId: 'todo' },
  { id: '2', title: 'Вёрстка', columnId: 'doing' },
];

export default function Example() {
  const kanban = useKanban<Task>({
    defaultValue: seed,
    getItemValue: (t) => t.id,
    getColumnId: (t) => t.columnId,
    setColumnId: (t, columnId) => ({ ...t, columnId }),
  });

  return (
    <Kanban kanban={kanban} className={classNames('flex gap-3', 'w-full max-w-xl')}>
      {(['todo', 'doing'] as const).map((columnId, index) => (
        <Kanban.Column key={index} className={classNames('flex-1', 'min-w-40')}>
          <Kanban.Column.Header className={classNames('text-sm', 'font-medium', 'mb-2')}>
            {columnId}
          </Kanban.Column.Header>
          <Kanban.Column.Body>
            <Kanban.CardList
              columnId={columnId}
              items={kanban.getItemsByColumnId(columnId).map(kanban.getItemValue)}
            >
              {kanban.getItemsByColumnId(columnId).map((task, taskIndex) => (
                <Kanban.Card
                  key={taskIndex}
                  value={task.id}
                  className={classNames('rounded-lg', 'border', 'px-3 py-2', 'text-sm', 'mb-2')}
                >
                  {task.title}
                </Kanban.Card>
              ))}
            </Kanban.CardList>
          </Kanban.Column.Body>
        </Kanban.Column>
      ))}
      <Kanban.Overlay />
    </Kanban>
  );
}
```