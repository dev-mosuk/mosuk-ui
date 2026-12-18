import { Checkbox as Component } from '@/components/Checkbox/components/component';
import { CheckboxProps } from '@/components/Checkbox/components/component.interface';
import { CheckboxIndicator } from '@/components/Checkbox/components/indicator/component';
import { CheckboxIndicatorProps } from '@/components/Checkbox/components/indicator/component.interface';
import {
  CheckboxAnimation,
  CheckboxVariant,
} from '@/components/Checkbox/enums/component.enums';

export const Checkbox = Object.assign(Component, {
  Indicator: CheckboxIndicator,
  ENUMS: {
    Variant: CheckboxVariant,
    Animation: CheckboxAnimation,
  },
});

export namespace Checkbox {
  export type Props = CheckboxProps;

  export namespace Indicator {
    export type Props = CheckboxIndicatorProps;
  }
}
