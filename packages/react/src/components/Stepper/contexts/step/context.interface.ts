import type { StepperStepStatus } from '@/components/Stepper/contexts/context.interface';

export type { StepperStepStatus };

export interface StepperStepContextProps {
  index: number;
  status: StepperStepStatus;
}
