import type {
  UseStepperProps,
  UseStepperStepProps,
} from '@/components/Stepper/hooks/hook.interface';
import { StepperContext } from '@/components/Stepper/contexts/context';
import { StepperStepContext } from '@/components/Stepper/contexts/step/context';
import { useContext } from 'react';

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
