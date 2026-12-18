'use client';

import { useMultiSelect } from '@/components/MultiSelect/hooks/useMultiSelect.hook';
import styles from '@/components/MultiSelect/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

import type { HTMLAttributes } from 'react';

export type MultiSelectChipsProps = HTMLAttributes<HTMLDivElement>;

export function MultiSelectChips({
  className,
  children,
  ...rest
}: MultiSelectChipsProps) {
  const { isDisabled } = useMultiSelect();

  return (
    <div
      {...rest}
      data-disabled={isDisabled || undefined}
      className={classNames(
        'mosuk-multi-select-chips',
        styles.chips,
        className,
      )}
    >
      {children}
    </div>
  );
}
