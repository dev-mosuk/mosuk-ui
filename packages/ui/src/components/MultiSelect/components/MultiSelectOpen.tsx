'use client';

import { InputGroup } from '@/components/input-group';
import { useMultiSelect } from '@/components/MultiSelect/hooks/useMultiSelect.hook';
import styles from '@/components/MultiSelect/styles/styles.module.css';
import { Popover } from '@/components/Popover';
import classNames from 'classnames';
import React from 'react';


export type MultiSelectOpenProps = Omit<Popover.Open.Props<'div'>, 'as'> &
  Pick<InputGroup.Props, 'variant' | 'size'>;

function isTypeableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
  );
}

export function MultiSelectOpen({
  className,
  children,
  variant,
  size,
  onFocusCapture,
  onPointerDownCapture,
  ...rest
}: MultiSelectOpenProps) {
  const { isOpen, onOpenChange, isDisabled, noteFieldPress } = useMultiSelect();

  return (
    <Popover.Open
      {...rest}
      as='div'
      isDisabled={isDisabled}
      className={classNames(
        'mosuk-multi-select',
        'group/multi-select',
        styles.open,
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
