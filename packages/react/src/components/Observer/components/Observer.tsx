import styles from '@/components/Observer/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';
import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type ObserverProps<C = 'aside'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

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

