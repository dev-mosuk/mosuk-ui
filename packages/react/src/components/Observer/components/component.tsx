import type { ObserverProps } from '@/components/Observer/components/component.interface';
import styles from '@/components/Observer/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function Observer<C = 'aside'>({ as, ...rest }: ObserverProps<C>) {
  const Component = (as || 'aside') as ElementType;

  return (
    <Component
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-observer',
        'group/observer',
        styles.observer,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
