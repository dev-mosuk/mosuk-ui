'use client';
import { useCallback, useMemo, useState } from 'react';
import {
  moveKanbanItem,
  reorderKanbanItem,
} from '@/components/Kanban/utilities/kanban.util';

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

export function useKanban<T>({
  value: valueProp,
  defaultValue = [],
  getItemValue,
  getColumnId,
  setColumnId,
  onValueChange,
}: UseKanbanProps<T>): UseKanbanReturn<T> {
  const [uncontrolledValue, setUncontrolledValue] =
    useState<T[]>(defaultValue);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolledValue;

  const setValue = useCallback(
    (next: T[] | ((previous: T[]) => T[])) => {
      if (isControlled) {
        const resolved =
          typeof next === 'function' ? next(valueProp as T[]) : next;
        onValueChange?.(resolved);
        return;
      }

      setUncontrolledValue((previous) => {
        const resolved =
          typeof next === 'function' ? next(previous) : next;
        onValueChange?.(resolved);
        return resolved;
      });
    },
    [isControlled, onValueChange, valueProp],
  );

  const getItemsByColumnId = useCallback(
    (columnId: string) =>
      value.filter((item) => getColumnId(item) === columnId),
    [getColumnId, value],
  );

  const moveItem = useCallback(
    (itemId: string, toColumnId: string, toIndex?: number) => {
      setValue((previous) =>
        moveKanbanItem({
          items: previous,
          itemId,
          toColumnId,
          toIndex,
          getItemValue,
          getColumnId,
          setColumnId,
        }),
      );
    },
    [getColumnId, getItemValue, setColumnId, setValue],
  );

  const reorderItem = useCallback(
    (itemId: string, overItemId: string) => {
      setValue((previous) =>
        reorderKanbanItem({
          items: previous,
          itemId,
          overItemId,
          getItemValue,
          getColumnId,
        }),
      );
    },
    [getColumnId, getItemValue, setValue],
  );

  return useMemo(
    () => ({
      value,
      setValue,
      getItemValue,
      getColumnId,
      setColumnId,
      getItemsByColumnId,
      moveItem,
      reorderItem,
    }),
    [
      getColumnId,
      getItemValue,
      getItemsByColumnId,
      moveItem,
      reorderItem,
      setColumnId,
      setValue,
      value,
    ],
  );
}

export function useKanbanColumn<T>(
  kanban: UseKanbanReturn<T>,
  columnId: string,
): UseKanbanColumnReturn<T> {
  const items = useMemo(
    () => kanban.getItemsByColumnId(columnId),
    [kanban, columnId],
  );

  return useMemo(
    () => ({
      items,
      columnId,
    }),
    [columnId, items],
  );
}
