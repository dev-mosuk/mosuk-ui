import { ToggleButton } from '@/components/Toggle/components/button/component';
import { ToggleButtonProps } from '@/components/Toggle/components/button/component.interface';
import { Toggle as Component } from '@/components/Toggle/components/component';
import type { ToggleProps } from '@/components/Toggle/components/component.interface';
import { ToggleIndicator } from '@/components/Toggle/components/indicator/component';
import { ToggleIndicatorProps } from '@/components/Toggle/components/indicator/component.interface';
import { ToggleVariant } from '@/components/Toggle/enums/component.enums';

export const Toggle = Object.assign(Component, {
  Button: ToggleButton,
  Indicator: ToggleIndicator,
  ENUMS: {
    Variant: ToggleVariant,
  },
});

export namespace Toggle {
  export type Props = ToggleProps;

  export namespace Button {
    export type Props<C = 'button'> = ToggleButtonProps<C>;
  }

  export namespace Indicator {
    export type Props = ToggleIndicatorProps;
  }
}
