'use client';

import {
  useStepper,
  useStepperStep,
} from '@/components/Stepper/hooks/useStepperStep.hook';
import styles from '@/components/Stepper/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type Ref,
} from 'react';

type StepperProgressOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  stroke?: number;
  progress?: number;
  style?: CSSProperties;
  className?: string;
};

export type StepperProgressProps<C = 'figure'> = StepperProgressOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'style' | 'children'>;

export function StepperProgress<C = 'figure'>({
  as,
  ref,
  progress: progressProp,
  stroke,
  className,
  style,
  ...rest
}: StepperProgressProps<C>) {
  const { step, orientation } = useStepper();
  const { index } = useStepperStep();
  const Component = (as ?? 'figure') as ElementType;

  const progress =
    progressProp !== undefined
      ? Math.min(1, Math.max(0, progressProp))
      : step > index
        ? 1
        : 0;

  return (
    <Component
      {...rest}
      ref={ref}
      aria-hidden='true'
      data-stroke={stroke}
      className={classNames(
        'mosuk-stepper-progress',
        styles.progress,
        className,
      )}
      style={
        {
          '--stepper-stroke': stroke,
          ...style,
        } as CSSProperties
      }
    >
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            transform:
              orientation === 'vertical'
                ? `scaleY(${progress})`
                : `scaleX(${progress})`,
          }}
        />
      </div>
    </Component>
  );
}
