import { Badge as Component } from '@/components/Badge/components/Badge';
import type { BadgeProps } from '@/components/Badge/components/Badge';
import { BadgeDot } from '@/components/Badge/components/BadgeDot';
import type { BadgeDotProps } from '@/components/Badge/components/BadgeDot';
import {
  BadgePlacement,
  BadgePress,
  BadgeVariant,
} from '@/components/Badge/enums/Badge.enums';

export const Badge = Object.assign(Component, {
  Dot: BadgeDot,
  ENUMS: {
    Variant: BadgeVariant,
    Press: BadgePress,
    Placement: BadgePlacement,
  },
});

export namespace Badge {
  export type Props<C = 'span'> = BadgeProps<C>;

  export namespace Dot {
    export type Props<C = 'span'> = BadgeDotProps<C>;
  }
}