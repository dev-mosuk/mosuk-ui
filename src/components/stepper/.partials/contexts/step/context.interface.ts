import type { StepperStepStatus } from '@/components/stepper/.partials/contexts/context.interface';

export type { StepperStepStatus };

export interface StepperStepContextProps {
  index: number;
  status: StepperStepStatus;
}
