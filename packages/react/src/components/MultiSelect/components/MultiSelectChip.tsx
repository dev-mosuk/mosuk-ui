'use client';

import { Button } from '@/components/Button';
import { MULTI_SELECT_CHIP_SIZE } from '@/components/MultiSelect/constants/MultiSelect.constant';
import { useMultiSelect } from '@/components/MultiSelect/hooks/useMultiSelect.hook';
import styles from '@/components/MultiSelect/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

import type { ReactNode } from 'react';

export type MultiSelectChipProps = Omit<Button.Props, 'children'> & {
  value: string;
  children?: ReactNode;
};

export function MultiSelectChip({
  value,
  className,
  children,
  size = MULTI_SELECT_CHIP_SIZE,
  variant = Button.ENUMS.Variant.Secondary,
  press = Button.ENUMS.Press.None,
  isDisabled: isDisabledProp,
  onClick,
  ...rest
}: MultiSelectChipProps) {
  const { isDisabled, removeSelected } = useMultiSelect();
  const locked = Boolean(isDisabledProp ?? isDisabled);

  return (
    <Button
      {...rest}
      type='button'
      size={size}
      variant={variant}
      press={press}
      isDisabled={locked}
      aria-label={rest['aria-label'] ?? `Remove ${value}`}
      className={classNames('mosuk-multi-select-chip', styles.chip, className)}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented || locked) {
          return;
        }

        removeSelected(value);
      }}
    >
      {children}
    </Button>
  );
}
