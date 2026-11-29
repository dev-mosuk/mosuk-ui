'use client';

import classNames from 'classnames';
import { ChevronUp } from 'lucide-react';
import React from 'react';

import type { TableHeaderColumnSortableProps } from '@/components/table/.partials/components/header-column-sortable/component.interface';
import { TABLE_HEADER_COLUMN_SORTABLE_DEFAULT_SHOW_INDICATOR } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/component.module.css';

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
