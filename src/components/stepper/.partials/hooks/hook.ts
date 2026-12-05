import type {
  UseStepperProps,
  UseStepperStepProps,
} from '@/components/stepper/.partials/hooks/hook.interface';
import { StepperContext } from '@/components/stepper/.partials/contexts/context';
import { StepperStepContext } from '@/components/stepper/.partials/contexts/step/context';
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
