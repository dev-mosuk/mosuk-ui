'use client';
import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React, {
  useCallback,
  useContext,
  useMemo,
  useState,
  type CSSProperties,
} from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { KANBAN_CARD_DEFAULT_IS_DISABLED } from '@/components/Kanban/constants/Kanban.constant';
import {
  KanbanCardContext,
  KanbanIsOverlayContext,
  KanbanRootContext,
} from '@/components/Kanban/contexts/Kanban.context';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanCardOwnProps = {
  ref?: Ref<HTMLDivElement>;
  value: string;
  isDisabled?: boolean;
};

export type KanbanCardProps = KanbanCardOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

export function KanbanCard({
  ref,
  value,
  isDisabled = KANBAN_CARD_DEFAULT_IS_DISABLED,
  style,
  className,
  children,
  ...rest
}: KanbanCardProps) {
  const isOverlay = useContext(KanbanIsOverlayContext);
  const rootContext = useContext(KanbanRootContext);
  const hasPlaceholder = rootContext?.hasPlaceholder ?? false;
  const [handleCount, setHandleCount] = useState(0);

  const {
    setNodeRef,
    transform,
    transition,
    attributes,
    listeners,
    isDragging,
  } = useSortable({
    id: value,
    disabled: isDisabled || isOverlay,
  });

  const registerHandle = useCallback(() => {
    setHandleCount((count) => count + 1);

    return () => {
      setHandleCount((count) => Math.max(0, count - 1));
    };
  }, []);

  const hasHandle = handleCount > 0;

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      setNodeRef(node);

      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref, setNodeRef],
  );

  const cardContextValue = useMemo(
    () =>
      isOverlay
        ? {
            listeners: undefined,
            isDragging: true,
            isDisabled: false,
            hasHandle: false,
            registerHandle: () => () => {},
          }
        : {
            listeners,
            isDragging,
            isDisabled,
            hasHandle,
            registerHandle,
          },
    [
      hasHandle,
      isDisabled,
      isDragging,
      isOverlay,
      listeners,
      registerHandle,
    ],
  );

  if (isOverlay) {
    return (
      <KanbanCardContext.Provider value={cardContextValue}>
        <div
          {...rest}
          data-value={value}
          data-dragging={true}
          data-overlay={true}
          className={classNames(
            'mosuk-kanban-card',
            styles.card,
            className,
          )}
        >
          {children}
        </div>
      </KanbanCardContext.Provider>
    );
  }

  const sortableStyle = {
    ...style,
    transition,
    transform: CSS.Transform.toString(transform),
  } as CSSProperties;

  return (
    <KanbanCardContext.Provider value={cardContextValue}>
      <div
        {...rest}
        {...attributes}
        {...(hasHandle ? undefined : listeners)}
        ref={setRefs}
        data-value={value}
        data-dragging={isDragging || undefined}
        data-placeholder={
          isDragging && hasPlaceholder ? true : undefined
        }
        data-disabled={isDisabled || undefined}
        style={sortableStyle}
        className={classNames(
          'mosuk-kanban-card',
          styles.card,
          className,
        )}
      >
        {children}
      </div>
    </KanbanCardContext.Provider>
  );
}
