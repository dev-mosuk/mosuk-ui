import { Checkbox as Component } from '@/components/Checkbox/components/Checkbox';
import { CheckboxProps } from '@/components/Checkbox/components/Checkbox';
import { CheckboxIndicator } from '@/components/Checkbox/components/CheckboxIndicator';
import { CheckboxIndicatorProps } from '@/components/Checkbox/components/CheckboxIndicator';
import {
  CheckboxAnimation,
  CheckboxVariant,
} from '@/components/Checkbox/enums/Checkbox.enums';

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
