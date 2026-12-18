'use client';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { SortDirection } from 'react-aria-components/Table';
import classNames from 'classnames';
import { ChevronUp } from 'lucide-react';
import React from 'react';
import { TABLE_HEADER_COLUMN_SORTABLE_DEFAULT_SHOW_INDICATOR } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';

type TableHeaderColumnSortableOwnProps = {
  ref?: Ref<HTMLSpanElement>;
  sortDirection?: SortDirection;
  showIndicator?: boolean;
  className?: string;
  indicator?: ReactNode;
  children?: ReactNode;
};

export type TableHeaderColumnSortableProps = TableHeaderColumnSortableOwnProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children' | 'color'>;

export function TableHeaderColumnSortable({
  ref,
  sortDirection,
  showIndicator = TABLE_HEADER_COLUMN_SORTABLE_DEFAULT_SHOW_INDICATOR,
  className,
  indicator,
  children,
  ...rest
}: TableHeaderColumnSortableProps) {
  const shouldRenderIndicator = showIndicator && sortDirection != null;

  let indicatorElement: React.ReactNode = null;

  if (shouldRenderIndicator) {
    if (indicator === undefined) {
      indicatorElement = (
        <ChevronUp
          className={styles.indicator}
          data-direction={sortDirection}
          aria-hidden
        />
      );
    } else if (React.isValidElement(indicator)) {
      const element = indicator as React.ReactElement<{
        className?: string;
        'data-direction'?: TableHeaderColumnSortableProps['sortDirection'];
      }>;

      indicatorElement = React.cloneElement(element, {
        className: classNames(styles.indicator, element.props.className),
        'data-direction': sortDirection,
      });
    } else {
      indicatorElement = indicator;
    }
  }

  return (
    <span
      {...rest}
      ref={ref}
      data-direction={sortDirection}
      className={classNames(
        'mosuk-table-header-column-sortable',
        styles.sortable,
        className,
      )}
    >
      {children}
      {indicatorElement}
    </span>
  );
}
