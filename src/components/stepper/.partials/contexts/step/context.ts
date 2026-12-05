import type { StepperStepContextProps } from '@/components/stepper/.partials/contexts/step/context.interface';
import { createContext } from 'react';

export const StepperStepContext =
  createContext<StepperStepContextProps | null>(null);
