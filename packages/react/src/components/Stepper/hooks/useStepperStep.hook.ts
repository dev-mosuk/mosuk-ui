import {
  StepperContext,
  type StepperContextProps,
} from '@/components/Stepper/contexts/Stepper.context';
import {
  StepperStepContext,
  type StepperStepContextProps,
} from '@/components/Stepper/contexts/StepperStep.context';
import { useContext } from 'react';

export type UseStepperProps = StepperContextProps;

export type UseStepperStepProps = StepperStepContextProps;

export function useStepper(): UseStepperProps {
  const context = useContext(StepperContext);

  if (!context) {
    throw new Error('useStepper must be used within Stepper');
  }

  return context;
}

export function useStepperStep(): UseStepperStepProps {
  const context = useContext(StepperStepContext);

  if (!context) {
    throw new Error('useStepperStep must be used within Stepper');
  }

  return context;
}
