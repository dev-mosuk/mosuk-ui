'use client';

import classNames from 'classnames';
import React, { useContext, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import {
  defaultDropAnimationSideEffects,
  DragOverlay,
  type DropAnimation,
} from '@dnd-kit/core';

import type { KanbanOverlayProps } from '@/components/kanban/.partials/components/overlay/component.interface';
import {
  KanbanIsOverlayContext,
  KanbanRootContext,
} from '@/components/kanban/.partials/providers/context/context';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

const subscribeToNothing = () => () => {};
const getIsMounted = () => true;
const getIsMountedOnServer = () => false;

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

export function KanbanOverlay({
  children,
  className,
  dropAnimation,
  modifiers,
  ...rest
}: KanbanOverlayProps) {
  const rootContext = useContext(KanbanRootContext);

  if (!rootContext) {
    throw new Error('Kanban.Overlay must be used within Kanban');
  }

  const {
    activeId,
    modifiers: rootModifiers,
    hasPlaceholder,
    registerOverlay,
  } = rootContext;

  useEffect(() => registerOverlay(), [registerOverlay]);

  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getIsMounted,
    getIsMountedOnServer,
  );

  const resolvedDropAnimation =
    dropAnimation ??
    (hasPlaceholder
      ? dropAnimationWithPlaceholder
      : dropAnimationWithoutPlaceholder);

  const content =
    activeId && children
      ? typeof children === 'function'
        ? children({ value: activeId })
        : children
      : null;

  if (!mounted) {
    return null;
  }

  return createPortal(
    <DragOverlay
      {...rest}
      dropAnimation={resolvedDropAnimation}
      modifiers={modifiers ?? rootModifiers}
      className={classNames(
        'mosuk-kanban-overlay',
        styles.overlay,
        activeId && 'cursor-grabbing',
        className,
      )}
    >
      <KanbanIsOverlayContext.Provider value={true}>
        {content}
      </KanbanIsOverlayContext.Provider>
    </DragOverlay>,
    document.body,
  );
}
