'use client';

import {
  useStepper,
  useStepperStep,
} from '@/components/Stepper/hooks/useStepperStep.hook';
import styles from '@/components/Stepper/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import React, {
  type CSSProperties,
  type ElementType,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
} from 'react';

type StepperStepOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  stroke?: number;
  style?: CSSProperties;
  className?: string;
  tabIndex?: number;
  onClick?: MouseEventHandler<any>;
  children?: ReactNode;
};

export type StepperStepProps<C = 'button'> = StepperStepOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'tabIndex'
    | 'onClick'
    | 'children'
    | 'disabled'
    | 'type'
  >;

export function StepperStep<C = 'button'>({
  as,
  ref,
  children,
  className,
  tabIndex,
  onClick,
  stroke,
  style,
  ...rest
}: StepperStepProps<C>) {
  const { isClickable, onStepChange } = useStepper();
  const { index, status } = useStepperStep();
  const Component = (as ?? 'button') as ElementType;
  const isNativeButton = (as ?? 'button') === 'button';

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event);

    if (event.defaultPrevented || !isClickable) {
      return;
    }

    onStepChange?.(index);
  };

  return (
    <Component
      {...rest}
      ref={ref}
      type={isNativeButton ? 'button' : undefined}
      data-status={status}
      data-clickable={isClickable ? 'true' : undefined}
      aria-current={status === 'active' ? 'step' : undefined}
      tabIndex={isClickable ? tabIndex : -1}
      data-stroke={stroke}
      style={
        {
          '--stepper-stroke': stroke,
          ...style,
        } as CSSProperties
      }
      className={classNames('mosuk-stepper-step', styles.step, className)}
      onClick={handleClick}
    >
      {children ??
        (status === 'complete' ? (
          <Check className={styles.check} strokeWidth={2} aria-hidden='true' />
        ) : null)}
    </Component>
  );
}
