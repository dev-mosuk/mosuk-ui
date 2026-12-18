import type { StepperStepStatus } from '@/components/Stepper/contexts/Stepper.context';
import { createContext } from 'react';

export type { StepperStepStatus };

export interface StepperStepContextProps {
  index: number;
  status: StepperStepStatus;
}

export const StepperStepContext =
  createContext<StepperStepContextProps | null>(null);