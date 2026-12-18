'use client';

import {
  closestCorners,
  DndContext,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragCancelEvent,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import classNames from 'classnames';
import React, {
  useCallback,
  useMemo,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react';

import type { UseKanbanReturn } from '@/components/Kanban/hooks/useKanban.hook';
import { KANBAN_DEFAULT_HAS_PLACEHOLDER } from '@/components/Kanban/constants/Kanban.constant';
import { KanbanRootContext } from '@/components/Kanban/contexts/Kanban.context';
import styles from '@/components/Kanban/styles/styles.module.css';
import {
  getItemIndexByValue,
  moveKanbanItem,
  reorderKanbanItem,
} from '@/components/Kanban/utilities/kanban.util';

type DndContextProps = ComponentProps<typeof DndContext>;

type KanbanOwnProps<T> = {
  kanban: UseKanbanReturn<T>;
  size?: number;
  hasPlaceholder?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type KanbanProps<T = unknown> = KanbanOwnProps<T> &
  Omit<
    DndContextProps,
    | 'children'
    | 'onDragStart'
    | 'onDragOver'
    | 'onDragEnd'
    | 'onDragCancel'
  >;

const MOUSE_SENSOR_OPTIONS = { activationConstraint: { distance: 8 } };
const TOUCH_SENSOR_OPTIONS = {
  activationConstraint: { delay: 200, tolerance: 5 },
};
const KEYBOARD_SENSOR_OPTIONS = {
  coordinateGetter: sortableKeyboardCoordinates,
};
const MEASURING_CONFIG = {
  droppable: { strategy: MeasuringStrategy.Always },
};

export function Kanban<T>({
  kanban,
  size,
  hasPlaceholder = KANBAN_DEFAULT_HAS_PLACEHOLDER,
  style,
  className,
  sensors: sensorsProp,
  measuring = MEASURING_CONFIG,
  collisionDetection = closestCorners,
  modifiers,
  children,
  ...rest
}: KanbanProps<T>) {
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [overId, setOverId] = useState<UniqueIdentifier | null>(null);
  const [overlayCount, setOverlayCount] = useState(0);

  const defaultSensors = useSensors(
    useSensor(MouseSensor, MOUSE_SENSOR_OPTIONS),
    useSensor(TouchSensor, TOUCH_SENSOR_OPTIONS),
    useSensor(KeyboardSensor, KEYBOARD_SENSOR_OPTIONS),
  );

  const registerOverlay = useCallback(() => {
    setOverlayCount((count) => count + 1);

    return () => {
      setOverlayCount((count) => Math.max(0, count - 1));
    };
  }, []);

  const findColumnId = useCallback(
    (itemId: UniqueIdentifier) => {
      const item = kanban.value.find(
        (entry) => kanban.getItemValue(entry) === String(itemId),
      );

      if (!item) {
        return null;
      }

      return kanban.getColumnId(item);
    },
    [kanban],
  );

  const resolveOverColumnId = useCallback(
    (over: UniqueIdentifier | null | undefined) => {
      if (over == null) {
        return null;
      }

      const asColumn = findColumnId(over);

      if (asColumn) {
        return asColumn;
      }

      // Droppable column containers use columnId as id
      return String(over);
    },
    [findColumnId],
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id);
    setOverId(event.active.id);
  }, []);

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;

      if (!over) {
        return;
      }

      setOverId(over.id);

      const activeItemId = String(active.id);
      const overItemId = String(over.id);
      const fromColumnId = findColumnId(active.id);
      const toColumnId = resolveOverColumnId(over.id);

      if (!fromColumnId || !toColumnId || fromColumnId === toColumnId) {
        return;
      }

      const overIsItem = findColumnId(over.id) != null;
      const columnItems = kanban.getItemsByColumnId(toColumnId);
      const toIndex = overIsItem
        ? columnItems.findIndex(
            (item) => kanban.getItemValue(item) === overItemId,
          )
        : columnItems.length;

      kanban.setValue((previous) =>
        moveKanbanItem({
          items: previous,
          itemId: activeItemId,
          toColumnId,
          toIndex: toIndex === -1 ? columnItems.length : toIndex,
          getItemValue: kanban.getItemValue,
          getColumnId: kanban.getColumnId,
          setColumnId: kanban.setColumnId,
        }),
      );
    },
    [findColumnId, kanban, resolveOverColumnId],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      setActiveId(null);
      setOverId(null);

      if (!over) {
        return;
      }

      const activeItemId = String(active.id);
      const overItemId = String(over.id);

      if (activeItemId === overItemId) {
        return;
      }

      const fromColumnId = findColumnId(active.id);
      const toColumnId = resolveOverColumnId(over.id);

      if (!fromColumnId || !toColumnId) {
        return;
      }

      if (fromColumnId === toColumnId && findColumnId(over.id)) {
        kanban.setValue((previous) =>
          reorderKanbanItem({
            items: previous,
            itemId: activeItemId,
            overItemId,
            getItemValue: kanban.getItemValue,
            getColumnId: kanban.getColumnId,
          }),
        );
        return;
      }

      if (fromColumnId !== toColumnId) {
        const overIsItem = findColumnId(over.id) != null;
        const columnItems = kanban
          .getItemsByColumnId(toColumnId)
          .filter(
            (item) => kanban.getItemValue(item) !== activeItemId,
          );
        const toIndex = overIsItem
          ? getItemIndexByValue(
              columnItems,
              kanban.getItemValue,
              overItemId,
            )
          : columnItems.length;

        kanban.setValue((previous) =>
          moveKanbanItem({
            items: previous,
            itemId: activeItemId,
            toColumnId,
            toIndex: toIndex === -1 ? columnItems.length : toIndex,
            getItemValue: kanban.getItemValue,
            getColumnId: kanban.getColumnId,
            setColumnId: kanban.setColumnId,
          }),
        );
      }
    },
    [findColumnId, kanban, resolveOverColumnId],
  );

  const handleDragCancel = useCallback((_event: DragCancelEvent) => {
    setActiveId(null);
    setOverId(null);
  }, []);

  const activeColumnId = activeId ? findColumnId(activeId) : null;
  const hasCustomOverlay = overlayCount > 0;

  const rootContextValue = useMemo(
    () => ({
      kanban: kanban as never,
      activeId,
      overId,
      activeColumnId,
      modifiers,
      hasPlaceholder,
      hasCustomOverlay,
      size: size ?? null,
      registerOverlay,
      findColumnId,
    }),
    [
      activeColumnId,
      activeId,
      findColumnId,
      hasCustomOverlay,
      hasPlaceholder,
      kanban,
      modifiers,
      overId,
      registerOverlay,
      size,
    ],
  );

  return (
    <KanbanRootContext.Provider value={rootContextValue}>
      <DndContext
        {...rest}
        sensors={sensorsProp ?? defaultSensors}
        collisionDetection={collisionDetection}
        measuring={measuring}
        modifiers={modifiers}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div
          data-size={size != null ? size : undefined}
          data-dragging={activeId !== null || undefined}
          style={
            {
              ...(size != null ? { '--kanban-size-prop': size } : null),
              ...style,
            } as CSSProperties
          }
          className={classNames(
            'mosuk-kanban',
            'group/kanban',
            styles.kanban,
            className,
          )}
        >
          {children}
        </div>
      </DndContext>
    </KanbanRootContext.Provider>
  );
}
