import type { StepperContextProps } from '@/components/stepper/.partials/contexts/context.interface';
import type { StepperStepContextProps } from '@/components/stepper/.partials/contexts/step/context.interface';
import type { ReactNode } from 'react';

export interface StepperProviderProps extends StepperContextProps {
  children?: ReactNode;
}

export interface StepperStepProviderProps extends StepperStepContextProps {
  children?: ReactNode;
}
