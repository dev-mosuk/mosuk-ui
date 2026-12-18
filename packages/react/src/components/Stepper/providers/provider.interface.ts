import type { StepperContextProps } from '@/components/Stepper/contexts/context.interface';
import type { StepperStepContextProps } from '@/components/Stepper/contexts/step/context.interface';
import type { ReactNode } from 'react';

export interface StepperProviderProps extends StepperContextProps {
  children?: ReactNode;
}

export interface StepperStepProviderProps extends StepperStepContextProps {
  children?: ReactNode;
}
