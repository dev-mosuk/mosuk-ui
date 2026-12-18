import type { StepperStepContextProps } from '@/components/Stepper/contexts/step/context.interface';
import { createContext } from 'react';

export const StepperStepContext =
  createContext<StepperStepContextProps | null>(null);
