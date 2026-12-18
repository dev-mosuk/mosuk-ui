import { Switch as Component } from '@/components/Switch/components/component';
import type { SwitchProps } from '@/components/Switch/components/component.interface';
import { SwitchThumb } from '@/components/Switch/components/thumb/component';
import type { SwitchThumbProps } from '@/components/Switch/components/thumb/component.interface';
import { SwitchVariant } from '@/components/Switch/enums/component.enums';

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
