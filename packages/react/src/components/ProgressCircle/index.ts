import { ProgressCircle as Component } from '@/components/ProgressCircle/components/component';
import { ProgressCircleProps } from '@/components/ProgressCircle/components/component.interface';
import { ProgressCircleIndicator } from '@/components/ProgressCircle/components/indicator/component';
import { ProgressCircleIndicatorProps } from '@/components/ProgressCircle/components/indicator/component.interface';
import { ProgressCircleVariant } from '@/components/ProgressCircle/enums/component.enums';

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
