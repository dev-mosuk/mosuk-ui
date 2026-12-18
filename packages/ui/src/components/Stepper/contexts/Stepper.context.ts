import { createContext } from 'react';

export type StepperOrientation = 'horizontal' | 'vertical';

export type StepperStepStatus = 'inactive' | 'active' | 'complete';

export interface StepperContextProps {
  step: number;
  onStepChange?: (step: number) => void;
  orientation: StepperOrientation;
  size?: number;
  isClickable: boolean;
  stepCount: number;
}

export const StepperContext = createContext<StepperContextProps | null>(null);