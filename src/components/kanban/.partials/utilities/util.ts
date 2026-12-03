import { arrayMove } from '@dnd-kit/sortable';

export function getItemIndexByValue<T>(
  items: T[],
  getItemValue: (item: T) => string,
  itemId: string,
): number {
  return items.findIndex((item) => getItemValue(item) === itemId);
}

export function moveKanbanItem<T>({
  items,
  itemId,
  toColumnId,
  toIndex,
  getItemValue,
  getColumnId,
  setColumnId,
}: {
  items: T[];
  itemId: string;
  toColumnId: string;
  toIndex?: number;
  getItemValue: (item: T) => string;
  getColumnId: (item: T) => string;
  setColumnId: (item: T, columnId: string) => T;
}): T[] {
  const fromIndex = getItemIndexByValue(items, getItemValue, itemId);

  if (fromIndex === -1) {
    return items;
  }

  const source = items[fromIndex];
  const nextItem = setColumnId(source, toColumnId);
  const without = [
    ...items.slice(0, fromIndex),
    ...items.slice(fromIndex + 1),
  ];

  const columnItems = without.filter(
    (item) => getColumnId(item) === toColumnId,
  );
  const insertAt =
    toIndex == null
      ? columnItems.length
      : Math.max(0, Math.min(toIndex, columnItems.length));

  if (columnItems.length === 0) {
    return [...without, nextItem];
  }

  const targetInColumn = columnItems[insertAt];
  const anchorId =
    targetInColumn != null ? getItemValue(targetInColumn) : null;

  if (anchorId == null) {
    return [...without, nextItem];
  }

  const absoluteIndex = getItemIndexByValue(
    without,
    getItemValue,
    anchorId,
  );

  if (absoluteIndex === -1) {
    return [...without, nextItem];
  }

  return [
    ...without.slice(0, absoluteIndex),
    nextItem,
    ...without.slice(absoluteIndex),
  ];
}

export function reorderKanbanItem<T>({
  items,
  itemId,
  overItemId,
  getItemValue,
  getColumnId,
}: {
  items: T[];
  itemId: string;
  overItemId: string;
  getItemValue: (item: T) => string;
  getColumnId: (item: T) => string;
}): T[] {
  const fromIndex = getItemIndexByValue(items, getItemValue, itemId);
  const toIndex = getItemIndexByValue(items, getItemValue, overItemId);

  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
    return items;
  }

  const fromColumn = getColumnId(items[fromIndex]);
  const toColumn = getColumnId(items[toIndex]);

  if (fromColumn !== toColumn) {
    return items;
  }

  return arrayMove(items, fromIndex, toIndex);
}
