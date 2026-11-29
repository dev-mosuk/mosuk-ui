import { Chip as Component } from '@/components/chip/.partials/components/component';
import type { ChipProps } from '@/components/chip/.partials/components/component.interface';
import {
  ChipAnimation,
  ChipColor,
  ChipFormat,
  ChipVariant,
} from '@/components/chip/.partials/enums/component.enums';

export const Chip = Object.assign(Component, {
  ENUMS: {
    Variant: ChipVariant,
    Format: ChipFormat,
    Color: ChipColor,
    Animation: ChipAnimation,
  },
});

export namespace Chip {
  export type Props<C = 'span'> = ChipProps<C>;
}
