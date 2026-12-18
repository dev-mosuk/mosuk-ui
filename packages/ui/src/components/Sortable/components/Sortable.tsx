'use client';

import classNames from 'classnames';
import React, {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactElement,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  defaultDropAnimationSideEffects,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragCancelEvent,
  type DragEndEvent,
  type DragStartEvent,
  type DropAnimation,
  type UniqueIdentifier,
} from '@dnd-kit/core';
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  type SortingStrategy,
} from '@dnd-kit/sortable';

import {
  SORTABLE_DEFAULT_HAS_PLACEHOLDER,
  SORTABLE_DEFAULT_STRATEGY,
} from '@/components/Sortable/constants/Sortable.constant';
import { SortableStrategy } from '@/components/Sortable/enums/Sortable.enums';
import {
  SortableIsOverlayContext,
  SortableRootContext,
} from '@/components/Sortable/contexts/Sortable.context';
import styles from '@/components/Sortable/styles/styles.module.css';

type DndContextProps = ComponentProps<typeof DndContext>;

export type SortableCommitMeta<T> = {
  event: DragEndEvent;
  activeIndex: number;
  overIndex: number;
  previousValue: T[];
};

export type SortableMoveEvent = {
  event: DragEndEvent;
  activeIndex: number;
  overIndex: number;
};

type SortableOwnProps<T> = {
  value: T[];
  getItemValue: (item: T) => string;
  strategy?: SortableStrategy | `${SortableStrategy}` | SortingStrategy;
  hasPlaceholder?: boolean;
  style?: CSSProperties;
  className?: string;
  onValueChange: (value: T[]) => void;
  onValueCommit?: (value: T[], meta: SortableCommitMeta<T>) => void;
  onMove?: (event: SortableMoveEvent) => void;
  onDragStart?: (event: DragStartEvent) => void;
  onDragEnd?: (event: DragEndEvent) => void;
  onDragCancel?: (event: DragCancelEvent) => void;
  children?: ReactNode;
};

export type SortableProps<T> = SortableOwnProps<T> &
  Omit<
    DndContextProps,
    'children' | 'onDragStart' | 'onDragEnd' | 'onDragCancel'
  >;

const subscribeToNothing = () => () => {};
const getIsMounted = () => true;
const getIsMountedOnServer = () => false;

const MOUSE_SENSOR_OPTIONS = { activationConstraint: { distance: 10 } };
const TOUCH_SENSOR_OPTIONS = {
  activationConstraint: { delay: 250, tolerance: 5 },
};
const KEYBOARD_SENSOR_OPTIONS = {
  coordinateGetter: sortableKeyboardCoordinates,
};
const MEASURING_CONFIG = {
  droppable: { strategy: MeasuringStrategy.Always },
};

const STRATEGY_MAP: Record<SortableStrategy, SortingStrategy> = {
  [SortableStrategy.Vertical]: verticalListSortingStrategy,
  [SortableStrategy.Horizontal]: rectSortingStrategy,
  [SortableStrategy.Grid]: rectSortingStrategy,
};

const dropAnimationWithPlaceholder: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.4',
      },
    },
  }),
};

const dropAnimationWithoutPlaceholder: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0',
      },
    },
  }),
};

function resolveStrategy(
  strategy: SortableProps<unknown>['strategy'],
): SortingStrategy {
  if (typeof strategy === 'string') {
    return STRATEGY_MAP[strategy as SortableStrategy] ?? verticalListSortingStrategy;
  }

  if (typeof strategy === 'function') {
    return strategy;
  }

  return STRATEGY_MAP[SORTABLE_DEFAULT_STRATEGY];
}

export function Sortable<T>({
  value,
  getItemValue,
  strategy = SORTABLE_DEFAULT_STRATEGY,
  hasPlaceholder = SORTABLE_DEFAULT_HAS_PLACEHOLDER,
  style,
  className,
  onValueChange,
  onValueCommit,
  onMove,
  onDragStart,
  onDragEnd,
  onDragCancel,
  sensors: sensorsProp,
  measuring = MEASURING_CONFIG,
  modifiers,
  children,
  ...rest
}: SortableProps<T>) {
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [overlayCount, setOverlayCount] = useState(0);

  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getIsMounted,
    getIsMountedOnServer,
  );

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

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      setActiveId(event.active.id);
      onDragStart?.(event);
    },
    [onDragStart],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);

      if (over) {
        const activeIndex = value.findIndex(
          (item) => getItemValue(item) === String(active.id),
        );
        const overIndex = value.findIndex(
          (item) => getItemValue(item) === String(over.id),
        );

        if (
          activeIndex !== -1 &&
          overIndex !== -1 &&
          activeIndex !== overIndex
        ) {
          if (onMove) {
            onMove({ event, activeIndex, overIndex });
          } else {
            const nextValue = arrayMove(value, activeIndex, overIndex);
            onValueChange(nextValue);
            onValueCommit?.(nextValue, {
              event,
              activeIndex,
              overIndex,
              previousValue: value,
            });
          }
        }
      }

      onDragEnd?.(event);
    },
    [value, getItemValue, onValueChange, onValueCommit, onMove, onDragEnd],
  );

  const handleDragCancel = useCallback(
    (event: DragCancelEvent) => {
      setActiveId(null);
      onDragCancel?.(event);
    },
    [onDragCancel],
  );

  const itemIds = useMemo(() => {
    const ids = value.map(getItemValue);

    if (process.env.NODE_ENV !== 'production') {
      const seen = new Set<string>();

      for (const id of ids) {
        if (seen.has(id)) {
          console.warn(
            `[Sortable] Duplicate item id "${id}". Item ids must be unique.`,
          );
          break;
        }

        seen.add(id);
      }
    }

    return ids;
  }, [value, getItemValue]);

  const hasCustomOverlay = overlayCount > 0;

  const dropAnimationConfig = hasPlaceholder
    ? dropAnimationWithPlaceholder
    : dropAnimationWithoutPlaceholder;

  const rootContextValue = useMemo(
    () => ({
      activeId,
      modifiers,
      hasPlaceholder,
      hasCustomOverlay,
      registerOverlay,
    }),
    [activeId, modifiers, hasPlaceholder, hasCustomOverlay, registerOverlay],
  );

  const overlayContent = useMemo(() => {
    if (!activeId) {
      return null;
    }

    let result: ReactNode = null;

    Children.forEach(children, (child) => {
      if (
        isValidElement(child) &&
        (child.props as { value?: string }).value === activeId
      ) {
        result = cloneElement(child as ReactElement<{ className?: string }>, {
          ...(child.props as object),
          className: classNames(
            (child.props as { className?: string }).className,
          ),
        });
      }
    });

    return result;
  }, [activeId, children]);

  return (
    <SortableRootContext.Provider value={rootContextValue}>
      <DndContext
        {...rest}
        sensors={sensorsProp ?? defaultSensors}
        modifiers={modifiers}
        measuring={measuring}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <SortableContext
          items={itemIds}
          strategy={resolveStrategy(strategy)}
        >
          <div
            data-dragging={activeId !== null || undefined}
            style={style}
            className={classNames(
              'mosuk-sortable',
              'group/sortable',
              styles.sortable,
              className,
            )}
          >
            {children}
          </div>
        </SortableContext>

        {mounted &&
          !hasCustomOverlay &&
          createPortal(
            <DragOverlay
              dropAnimation={dropAnimationConfig}
              modifiers={modifiers}
              className={classNames(styles.overlay, activeId && 'cursor-grabbing')}
              style={
                {
                  zIndex: 50,
                } as CSSProperties
              }
            >
              <SortableIsOverlayContext.Provider value={true}>
                {overlayContent}
              </SortableIsOverlayContext.Provider>
            </DragOverlay>,
            document.body,
          )}
      </DndContext>
    </SortableRootContext.Provider>
  );
}
