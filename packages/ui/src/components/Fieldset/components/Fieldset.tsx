import { FieldsetProvider } from '@/components/Fieldset/providers/Fieldset.provider';
import styles from '@/components/Fieldset/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';
import type { FieldsetContextProps } from '@/components/Fieldset/contexts/Fieldset.context';
import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type FieldsetProps<C = 'fieldset'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'disabled' | 'className' | 'children'> &
  Partial<FieldsetContextProps>;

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
