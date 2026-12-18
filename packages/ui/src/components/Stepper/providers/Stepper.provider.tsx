'use client';

import {
  StepperContext,
  type StepperContextProps,
} from '@/components/Stepper/contexts/Stepper.context';
import {
  StepperStepContext,
  type StepperStepContextProps,
} from '@/components/Stepper/contexts/StepperStep.context';
import React, { useMemo, type ReactNode } from 'react';

export interface StepperProviderProps extends StepperContextProps {
  children?: ReactNode;
}

export interface StepperStepProviderProps extends StepperStepContextProps {
  children?: ReactNode;
}

export function StepperProvider({
  children,
  step,
  onStepChange,
  orientation,
  size,
  isClickable,
  stepCount,
}: StepperProviderProps) {
  const value = useMemo(
    () => ({
      step,
      onStepChange,
      orientation,
      size,
      isClickable,
      stepCount,
    }),
    [step, onStepChange, orientation, size, isClickable, stepCount],
  );

  return (
    <StepperContext.Provider value={value}>{children}</StepperContext.Provider>
  );
}

export function StepperStepProvider({
  children,
  index,
  status,
}: StepperStepProviderProps) {
  const value = useMemo(
    () => ({
      index,
      status,
    }),
    [index, status],
  );

  return (
    <StepperStepContext.Provider value={value}>
      {children}
    </StepperStepContext.Provider>
  );
}