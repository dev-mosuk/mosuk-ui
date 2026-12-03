'use client';

import classNames from 'classnames';
import React, { useContext, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import {
  defaultDropAnimationSideEffects,
  DragOverlay,
  type DropAnimation,
} from '@dnd-kit/core';

import type { SortableOverlayProps } from '@/components/sortable/.partials/components/overlay/component.interface';
import {
  SortableIsOverlayContext,
  SortableRootContext,
} from '@/components/sortable/.partials/providers/context/context';
import styles from '@/components/sortable/.partials/styles/styles.module.css';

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

export function SortableOverlay({
  children,
  className,
  dropAnimation,
  modifiers,
  ...rest
}: SortableOverlayProps) {
  const rootContext = useContext(SortableRootContext);

  if (!rootContext) {
    throw new Error('Sortable.Overlay must be used within Sortable');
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
        'mosuk-sortable-overlay',
        styles.overlay,
        activeId && 'cursor-grabbing',
        className,
      )}
    >
      <SortableIsOverlayContext.Provider value={true}>
        {content}
      </SortableIsOverlayContext.Provider>
    </DragOverlay>,
    document.body,
  );
}
