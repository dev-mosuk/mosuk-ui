import { useFieldset } from '@/components/Fieldset/hooks/useFieldset.hook';
import styles from '@/components/Fieldset/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';
import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type FieldsetFieldLabelProps<C = 'label'> = {
  as?: C;
  ref?: Ref<any>;
  htmlFor?: string;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'htmlFor' | 'className' | 'children'>;

export function FieldsetFieldLabel<C = 'label'>({
  as,
  ...rest
}: FieldsetFieldLabelProps<C>) {
  const Component = (as || 'label') as ElementType;

  const { id } = useFieldset();

  const uniqueId = rest?.htmlFor ?? id;

  return (
    <Component
      {...rest}
      htmlFor={uniqueId}
      className={classNames(
        'mosuk-fieldset-field-label',
        styles.label,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
