import { ColorSwatch as Component } from '@/components/ColorSwatch/components/ColorSwatch';
import {
  ColorSwatchShape,
  ColorSwatchSize,
} from '@/components/ColorSwatch/enums/ColorSwatch.enums';
import type { ColorSwatchProps } from '@/components/ColorSwatch/types/ColorSwatch.types';

export const ColorSwatch = Object.assign(Component, {
  ENUMS: {
    Shape: ColorSwatchShape,
    Size: ColorSwatchSize,
  },
});

export namespace ColorSwatch {
  export type Props = ColorSwatchProps;
}
