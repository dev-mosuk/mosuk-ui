import { Button } from '@/components/Button';
import type { EmptyButtonProps } from '@/components/Empty/components/button/component.interface';
import styles from '@/components/Empty/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function EmptyButton<C = 'button'>({
  ...rest
}: EmptyButtonProps<C>) {
  return (
    <Button
      {...rest}
      size={rest.size ?? 8}
      variant={rest.variant ?? Button.ENUMS.Variant.Primary}
      className={classNames(
        'mosuk-empty-button',
        styles.button,
        rest?.className,
      )}
    >
      {rest?.children}
    </Button>
  );
}
