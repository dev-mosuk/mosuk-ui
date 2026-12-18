import styles from '@/components/Breadcrumbs/styles/styles.module.css';
import { Button } from '@/components/Button';
import type { Button as ButtonType } from '@/components/Button';
import classNames from 'classnames';
import React from 'react';

export type BreadcrumbsButtonProps<C = 'span'> = ButtonType.Props<C>;

export function BreadcrumbsButton<C = 'span'>({
  ...rest
}: BreadcrumbsButtonProps<C>) {
  return (
    <Button
      {...rest}
      as={(rest.as ?? 'span') as C}
      variant={rest.variant ?? Button.ENUMS.Variant.Ghost}
      press={rest.press ?? Button.ENUMS.Press.None}
      className={classNames(
        'mosuk-breadcrumbs-button',
        styles.button,
        rest?.className,
      )}
    >
      {rest?.children}
    </Button>
  );
}