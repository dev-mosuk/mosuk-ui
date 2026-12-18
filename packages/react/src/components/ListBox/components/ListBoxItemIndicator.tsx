'use client';

import { ListBoxItemContext } from '@/components/ListBox/contexts/ListBoxItem.context';
import styles from '@/components/ListBox/styles/styles.module.css';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import React, { useContext, type HTMLAttributes, type ReactNode } from 'react';

export interface ListBoxItemIndicatorProps
  extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

export function ListBoxItemIndicator({
  className,
  children,
  ...rest
}: ListBoxItemIndicatorProps) {
  const item = useContext(ListBoxItemContext);
  const isSelected = Boolean(item?.isSelected);

  return (
    <span
      {...rest}
      aria-hidden={!isSelected}
      data-visible={isSelected || undefined}
      className={classNames(
        'mosuk-list-box-item-indicator',
        styles.indicator,
        className,
      )}
    >
      {children ?? <Check />}
    </span>
  );
}
