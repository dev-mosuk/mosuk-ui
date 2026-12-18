import styles from '@/components/Fieldset/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';
import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type FieldsetFieldProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function FieldsetField<C = 'div'>({
  as,
  ...rest
}: FieldsetFieldProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-fieldset-field',
        styles.field,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
