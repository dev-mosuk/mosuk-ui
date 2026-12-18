import { ProgressBar as Component } from '@/components/ProgressBar/components/ProgressBar';
import { ProgressBarProps } from '@/components/ProgressBar/components/ProgressBar';
import { ProgressBarIndicator } from '@/components/ProgressBar/components/ProgressBarIndicator';
import { ProgressBarIndicatorProps } from '@/components/ProgressBar/components/ProgressBarIndicator';
import { ProgressBarVariant } from '@/components/ProgressBar/enums/ProgressBar.enums';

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
