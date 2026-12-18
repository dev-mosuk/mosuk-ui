'use client';

import { InputGroup } from '@/components/input-group';
import { Popover } from '@/components/Popover';
import { useSelect } from '@/components/Select/hooks/useSelect.hook';
import styles from '@/components/Select/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';


export type SelectOpenProps = Omit<Popover.Open.Props<'div'>, 'as'> &
  Pick<InputGroup.Props, 'variant' | 'size'>;

function isTypeableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
  );
}

export function SelectOpen({
  className,
  children,
  variant,
  size,
  onFocusCapture,
  onPointerDownCapture,
  ...rest
}: SelectOpenProps) {
  const { isOpen, onOpenChange, isDisabled, noteFieldPress } = useSelect();

  return (
    <Popover.Open
      {...rest}
      as='div'
      isDisabled={isDisabled}
      className={classNames(
        'mosuk-select',
        'group/select',
        styles.select,
        className,
      )}
      onPointerDownCapture={(event) => {
        onPointerDownCapture?.(event as React.PointerEvent<HTMLDivElement>);

        if (isTypeableTarget(event.target)) {
          noteFieldPress();
        }
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event as React.FocusEvent<HTMLDivElement>);

        if (isDisabled || isOpen || event.defaultPrevented) {
          return;
        }

        if (isTypeableTarget(event.target)) {
          onOpenChange(true);
        }
      }}
    >
      <InputGroup
        variant={variant}
        size={size}
        isDisabled={isDisabled}
        className={styles.group}
      >
        {children}
      </InputGroup>
    </Popover.Open>
  );
}
