import { Button } from '@/components/Button';
import type { ButtonProps } from '@/components/Button/components/Button';
import styles from '@/components/Empty/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export type EmptyButtonProps<C = 'button'> = ButtonProps<C>;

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

