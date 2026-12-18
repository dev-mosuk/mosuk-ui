import { ProgressCircle as Component } from '@/components/ProgressCircle/components/ProgressCircle';
import { ProgressCircleProps } from '@/components/ProgressCircle/components/ProgressCircle';
import { ProgressCircleIndicator } from '@/components/ProgressCircle/components/ProgressCircleIndicator';
import { ProgressCircleIndicatorProps } from '@/components/ProgressCircle/components/ProgressCircleIndicator';
import { ProgressCircleVariant } from '@/components/ProgressCircle/enums/ProgressCircle.enums';

export const ProgressCircle = Object.assign(Component, {
  Indicator: ProgressCircleIndicator,
  ENUMS: {
    Variant: ProgressCircleVariant,
  },
});

export namespace ProgressCircle {
  export type Props = ProgressCircleProps;

  export namespace Indicator {
    export type Props = ProgressCircleIndicatorProps;
  }
}
