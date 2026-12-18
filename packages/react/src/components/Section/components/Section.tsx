import styles from '@/components/Section/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';
import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type SectionProps<C = 'section'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function Section<C = 'section'>({ as, ref, ...rest }: SectionProps<C>) {
  const Component = (as ?? 'section') as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-section',
        'group/section',
        styles.section,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

