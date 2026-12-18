import { ToggleButton } from '@/components/Toggle/components/ToggleButton';
import type { ToggleButtonProps } from '@/components/Toggle/components/ToggleButton';
import { Toggle as Component } from '@/components/Toggle/components/Toggle';
import type { ToggleProps } from '@/components/Toggle/components/Toggle';
import { ToggleIndicator } from '@/components/Toggle/components/ToggleIndicator';
import type { ToggleIndicatorProps } from '@/components/Toggle/components/ToggleIndicator';
import { ToggleVariant } from '@/components/Toggle/enums/Toggle.enums';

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