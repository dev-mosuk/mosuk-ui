import { Switch as Component } from '@/components/Switch/components/Switch';
import type { SwitchProps } from '@/components/Switch/components/Switch';
import { SwitchThumb } from '@/components/Switch/components/SwitchThumb';
import type { SwitchThumbProps } from '@/components/Switch/components/SwitchThumb';
import { SwitchVariant } from '@/components/Switch/enums/Switch.enums';

export const Switch = Object.assign(Component, {
  Thumb: SwitchThumb,
  ENUMS: {
    Variant: SwitchVariant,
  },
});

export namespace Switch {
  export type Props = SwitchProps;

  export namespace Thumb {
    export type Props = SwitchThumbProps;
  }
}
