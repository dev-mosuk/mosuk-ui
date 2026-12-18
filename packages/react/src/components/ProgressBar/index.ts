import { ProgressBar as Component } from '@/components/ProgressBar/components/component';
import { ProgressBarProps } from '@/components/ProgressBar/components/component.interface';
import { ProgressBarIndicator } from '@/components/ProgressBar/components/indicator/component';
import { ProgressBarIndicatorProps } from '@/components/ProgressBar/components/indicator/component.interface';
import { ProgressBarVariant } from '@/components/ProgressBar/enums/component.enums';

export const ProgressBar = Object.assign(Component, {
  Indicator: ProgressBarIndicator,
  ENUMS: {
    Variant: ProgressBarVariant,
  },
});

export namespace ProgressBar {
  export type Props = ProgressBarProps;

  export namespace Indicator {
    export type Props = ProgressBarIndicatorProps;
  }
}
