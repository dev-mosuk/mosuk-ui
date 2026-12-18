import { FieldsetProps } from '@/components/Fieldset/components/component.interface';
import { FieldsetProvider } from '@/components/Fieldset/providers/provider';
import styles from '@/components/Fieldset/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

export function Fieldset<C = 'fieldset'>({
  as,
  isDisabled,
  ...rest
}: FieldsetProps<C>) {
  const Component = (as || 'fieldset') as ElementType;

  return (
    <FieldsetProvider>
      <Component
        {...rest}
        disabled={isDisabled}
        className={classNames(
          'mosuk-fieldset',
          'group/fieldset',
          styles.fieldset,
          rest?.className,
        )}
      >
        {rest?.children}
      </Component>
    </FieldsetProvider>
  );
}
