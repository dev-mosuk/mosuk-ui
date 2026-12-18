export type PageKanbanTask = {
  id: string;
  title: string;
  column: string;
};

export const PageKanbanTasksConstants: PageKanbanTask[] =
  [
    { id: 'task-1', title: 'Согласовать макет', column: 'todo' },
    { id: 'task-2', title: 'Подключить API', column: 'todo' },
    { id: 'task-3', title: 'Проверить адаптив', column: 'doing' },
    { id: 'task-4', title: 'Обновить документацию', column: 'done' },
  ];

