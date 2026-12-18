import { Chip as Component } from '@/components/Chip/components/Chip';
import type { ChipProps } from '@/components/Chip/components/Chip';
import {
  ChipAnimation,
  ChipColor,
  ChipFormat,
  ChipVariant,
} from '@/components/Chip/enums/Chip.enums';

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