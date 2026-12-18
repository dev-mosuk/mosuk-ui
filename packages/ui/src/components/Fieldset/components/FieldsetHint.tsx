import styles from '@/components/Fieldset/styles/styles.module.css';
import { Hint } from '@/components/Hint';
import { HintVariant } from '@/components/Hint/enums/Hint.enums';
import classNames from 'classnames';
import { CircleAlert, CircleCheck, CircleMinus, Info } from 'lucide-react';
import React from 'react';
import { FieldsetHintType } from '@/components/Fieldset/enums/Fieldset.enums';
import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type FieldsetHintProps<C = 'p'> = {
  as?: C;
  ref?: Ref<any>;
  type?: FieldsetHintType | `${FieldsetHintType}`;
  children?: ReactNode;
  className?: string;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'children' | 'className'>;

const FIELDSET_HINT_VARIANT: Record<FieldsetHintType, HintVariant> = {
  [FieldsetHintType.Info]: HintVariant.Primary,
  [FieldsetHintType.Success]: HintVariant.Green,
  [FieldsetHintType.Warning]: HintVariant.Orange,
  [FieldsetHintType.Error]: HintVariant.Red,
};

const FIELDSET_HINT_ICON = {
  [FieldsetHintType.Info]: Info,
  [FieldsetHintType.Success]: CircleCheck,
  [FieldsetHintType.Warning]: CircleMinus,
  [FieldsetHintType.Error]: CircleAlert,
} as const;

export function FieldsetHint<C = 'p'>({
  as,
  type,
  children,
  className,
  ...rest
}: FieldsetHintProps<C>) {
  const hintType = type ?? FieldsetHintType.Info;
  const Icon = FIELDSET_HINT_ICON[hintType];

  return (
    <Hint
      {...({
        ...rest,
        as,
        variant: FIELDSET_HINT_VARIANT[hintType],
        className: classNames('mosuk-fieldset-hint', styles.hint, className),
        children: (
          <>
            <Icon aria-hidden strokeWidth={2} />
            {children}
          </>
        ),
      } as unknown as Hint.Props<C>)}
    />
  );
}
