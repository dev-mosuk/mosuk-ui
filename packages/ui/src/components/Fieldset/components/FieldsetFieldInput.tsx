import { useFieldset } from '@/components/Fieldset/hooks/useFieldset.hook';
import styles from '@/components/Fieldset/styles/styles.module.css';
import { Input } from '@/components/Input';
import classNames from 'classnames';
import React, { ElementType, useEffect, useId } from 'react';
import { Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type FieldsetFieldInputProps<C = 'input'> = {
  as?: C;
  ref?: Ref<any>;
  id?: string;
  name?: string;
  placeholder?: string;
  className?: string;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'id' | 'name' | 'placeholder' | 'className'
>;

export function FieldsetFieldInput<C = 'input'>({
  as,
  ...rest
}: FieldsetFieldInputProps<C>) {
  const Component = (as || Input) as ElementType;

  const { setId, setName } = useFieldset();

  const uniqueId = rest?.id ?? useId();
  const uniqueName = rest?.name ?? uniqueId;

  useEffect(() => {
    setId(uniqueId);
    setName(uniqueName);
  }, [setId, setName, uniqueId, uniqueName]);

  return (
    <Component
      {...rest}
      id={uniqueId}
      name={uniqueName}
      placeholder={rest?.placeholder ?? ''}
      className={classNames(
        'mosuk-fieldset-field-input',
        styles.input,
        rest?.className,
      )}
    />
  );
}
