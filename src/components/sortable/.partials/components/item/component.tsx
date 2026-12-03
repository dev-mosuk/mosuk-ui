'use client';

import classNames from 'classnames';
import React, {
  useCallback,
  useContext,
  useMemo,
  useState,
  type CSSProperties,
} from 'react';
import {
  defaultAnimateLayoutChanges,
  useSortable,
  type AnimateLayoutChanges,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { SortableItemProps } from '@/components/sortable/.partials/components/item/component.interface';
import { SORTABLE_ITEM_DEFAULT_IS_DISABLED } from '@/components/sortable/.partials/constants/component.constants';
import {
  SortableIsOverlayContext,
  SortableItemContext,
  SortableRootContext,
} from '@/components/sortable/.partials/providers/context/context';
import styles from '@/components/sortable/.partials/styles/styles.module.css';

const animateLayoutChanges: AnimateLayoutChanges = (args) =>
  defaultAnimateLayoutChanges({ ...args, wasDragging: true });

export function SortableItem({
  ref,
  value,
  isDisabled = SORTABLE_ITEM_DEFAULT_IS_DISABLED,
  style,
  className,
  children,
  ...rest
}: SortableItemProps) {
  const isOverlay = useContext(SortableIsOverlayContext);
  const rootContext = useContext(SortableRootContext);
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
    animateLayoutChanges,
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

  const itemContextValue = useMemo(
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
      isOverlay,
      listeners,
      isDragging,
      isDisabled,
      hasHandle,
      registerHandle,
    ],
  );

  if (isOverlay) {
    return (
      <SortableItemContext.Provider value={itemContextValue}>
        <div
          {...rest}
          data-value={value}
          data-dragging={true}
          data-overlay={true}
          className={classNames(
            'mosuk-sortable-item',
            styles.item,
            className,
          )}
        >
          {children}
        </div>
      </SortableItemContext.Provider>
    );
  }

  const sortableStyle = {
    ...style,
    transition,
    transform: CSS.Transform.toString(transform),
  } as CSSProperties;

  return (
    <SortableItemContext.Provider value={itemContextValue}>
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
          'mosuk-sortable-item',
          styles.item,
          className,
        )}
      >
        {children}
      </div>
    </SortableItemContext.Provider>
  );
}
