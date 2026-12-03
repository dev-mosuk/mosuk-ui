export type UseKanbanProps<T> = {
  value?: T[];
  defaultValue?: T[];
  getItemValue: (item: T) => string;
  getColumnId: (item: T) => string;
  setColumnId: (item: T, columnId: string) => T;
  onValueChange?: (value: T[]) => void;
};

export type UseKanbanReturn<T> = {
  value: T[];
  setValue: (value: T[] | ((previous: T[]) => T[])) => void;
  getItemValue: (item: T) => string;
  getColumnId: (item: T) => string;
  setColumnId: (item: T, columnId: string) => T;
  getItemsByColumnId: (columnId: string) => T[];
  moveItem: (
    itemId: string,
    toColumnId: string,
    toIndex?: number,
  ) => void;
  reorderItem: (itemId: string, overItemId: string) => void;
};

export type UseKanbanColumnReturn<T> = {
  items: T[];
  columnId: string;
};
