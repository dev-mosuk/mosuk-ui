import { BreadcrumbsIconProps } from '@/components/Breadcrumbs/components/icon/component.interface';
import styles from '@/components/Breadcrumbs/styles/styles.module.css';
import { Button } from '@/components/Button';
import classNames from 'classnames';
import React from 'react';

export function BreadcrumbsIcon<C = 'span'>({
  ...rest
}: BreadcrumbsIconProps<C>) {
  return (
    <Button
      {...rest}
      as={(rest.as ?? 'figure') as C}
      format={rest.format ?? Button.ENUMS.Format.Icon}
      variant={rest.variant ?? Button.ENUMS.Variant.Ghost}
      press={rest.press ?? Button.ENUMS.Press.None}
      className={classNames(
        'mosuk-breadcrumbs-icon',
        styles.icon,
        rest?.className,
      )}
    >
      {rest?.children}
    </Button>
  );
}
