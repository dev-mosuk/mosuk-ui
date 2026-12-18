import { FieldsetFieldLabelProps } from '@/components/Fieldset/components/field-label/component.interface';
import { useFieldset } from '@/components/Fieldset/hooks/hook';
import styles from '@/components/Fieldset/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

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
