import { BreadcrumbsButtonProps } from '@/components/Breadcrumbs/components/button/component.interface';
import styles from '@/components/Breadcrumbs/styles/styles.module.css';
import { Button } from '@/components/Button';
import classNames from 'classnames';
import React from 'react';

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
