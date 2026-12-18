import { Stepper as Component } from '@/components/Stepper/components/component';
import type { StepperProps } from '@/components/Stepper/components/component.interface';
import { StepperProgress } from '@/components/Stepper/components/progress/component';
import type { StepperProgressProps } from '@/components/Stepper/components/progress/component.interface';
import { StepperStep } from '@/components/Stepper/components/step/component';
import type { StepperStepProps } from '@/components/Stepper/components/step/component.interface';
import { useStepperStep } from '@/components/Stepper/hooks/hook';
import type { UseStepperStepProps } from '@/components/Stepper/hooks/hook.interface';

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
