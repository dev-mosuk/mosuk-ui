import { Badge as Component } from '@/components/Badge/components/component';
import type { BadgeProps } from '@/components/Badge/components/component.interface';
import { BadgeDot } from '@/components/Badge/components/dot/component';
import type { BadgeDotProps } from '@/components/Badge/components/dot/component.interface';
import {
  BadgePlacement,
  BadgePress,
  BadgeVariant,
} from '@/components/Badge/enums/component.enums';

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
