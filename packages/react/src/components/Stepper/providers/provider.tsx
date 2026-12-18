'use client';

import { StepperContext } from '@/components/Stepper/contexts/context';
import { StepperStepContext } from '@/components/Stepper/contexts/step/context';
import type {
  StepperProviderProps,
  StepperStepProviderProps,
} from '@/components/Stepper/providers/provider.interface';
import React, { useMemo } from 'react';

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
