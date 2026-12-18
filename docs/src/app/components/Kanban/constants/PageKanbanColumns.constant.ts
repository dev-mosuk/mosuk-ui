export type PageKanbanColumn = {
  id: string;
  label: string;
};

export const PageKanbanColumnsConstants: PageKanbanColumn[] =
  [
    { id: 'todo', label: 'К выполнению' },
    { id: 'doing', label: 'В работе' },
    { id: 'done', label: 'Готово' },
  ];
