import { Stepper as Component } from '@/components/Stepper/components/Stepper';
import type { StepperProps } from '@/components/Stepper/components/Stepper';
import { StepperProgress } from '@/components/Stepper/components/StepperProgress';
import type { StepperProgressProps } from '@/components/Stepper/components/StepperProgress';
import { StepperStep } from '@/components/Stepper/components/StepperStep';
import type { StepperStepProps } from '@/components/Stepper/components/StepperStep';
import { useStepperStep } from '@/components/Stepper/hooks/useStepperStep.hook';
import type { UseStepperStepProps } from '@/components/Stepper/hooks/useStepperStep.hook';

export const Stepper = Object.assign(Component, {
  Step: StepperStep,
  Progress: StepperProgress,
});

export { useStepperStep };

export namespace Stepper {
  export type Props = StepperProps;

  export namespace Step {
    export type Props = StepperStepProps;
  }

  export namespace Progress {
    export type Props = StepperProgressProps;
  }
}

export namespace useStepperStep {
  export type Props = UseStepperStepProps;
}