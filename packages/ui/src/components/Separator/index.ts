import { Separator as Component } from '@/components/Separator/components/Separator';
import type { SeparatorProps as ComponentProps } from '@/components/Separator/components/Separator';
import {
  SeparatorOrientation,
  SeparatorVariant,
} from '@/components/Separator/enums/Separator.enums';

export const Separator = Object.assign(Component, {
  ENUMS: {
    Orientation: SeparatorOrientation,
    Variant: SeparatorVariant,
  },
});

export namespace Separator {
  export type Props<C = 'hr'> = ComponentProps<C>;
}