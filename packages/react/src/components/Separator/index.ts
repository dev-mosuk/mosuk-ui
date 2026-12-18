import { Separator as Component } from '@/components/Separator/components/component';
import type { SeparatorProps as ComponentProps } from '@/components/Separator/components/component.interface';
import {
  SeparatorOrientation,
  SeparatorVariant,
} from '@/components/Separator/enums/component.enums';

export const Separator = Object.assign(Component, {
  ENUMS: {
    Orientation: SeparatorOrientation,
    Variant: SeparatorVariant,
  },
});

export namespace Separator {
  export type Props<C = 'hr'> = ComponentProps<C>;
}
