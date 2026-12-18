import { Typography as Component } from '@/components/Typography/components/component';
import type { TypographyProps } from '@/components/Typography/components/component.interface';
import {
  TypographyAlign,
  TypographyAnimation,
  TypographyLineHeight,
  TypographyPress,
  TypographyType,
  TypographyVariant,
  TypographyWeight,
} from '@/components/Typography/enums/component.enums';

export const Typography = Object.assign(Component, {
  ENUMS: {
    Type: TypographyType,
    Align: TypographyAlign,
    Weight: TypographyWeight,
    LineHeight: TypographyLineHeight,
    Variant: TypographyVariant,
    Animation: TypographyAnimation,
    Press: TypographyPress,
  },
});

export namespace Typography {
  export type Props<C = 'p'> = TypographyProps<C>;
}
