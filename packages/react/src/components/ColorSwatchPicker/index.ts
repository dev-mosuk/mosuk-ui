import { ColorSwatchPicker as Component } from '@/components/ColorSwatchPicker/components/ColorSwatchPicker';
import { ColorSwatchPickerIndicator } from '@/components/ColorSwatchPicker/components/ColorSwatchPickerIndicator';
import { ColorSwatchPickerItem } from '@/components/ColorSwatchPicker/components/ColorSwatchPickerItem';
import { ColorSwatchPickerSwatch } from '@/components/ColorSwatchPicker/components/ColorSwatchPickerSwatch';
import {
  ColorSwatchPickerLayout,
  ColorSwatchPickerSize,
  ColorSwatchPickerVariant,
} from '@/components/ColorSwatchPicker/enums/ColorSwatchPicker.enums';
import type {
  ColorSwatchPickerIndicatorProps,
  ColorSwatchPickerItemProps,
  ColorSwatchPickerProps,
  ColorSwatchPickerSwatchProps,
} from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';

export const ColorSwatchPicker = Object.assign(Component, {
  Item: ColorSwatchPickerItem,
  Swatch: ColorSwatchPickerSwatch,
  Indicator: ColorSwatchPickerIndicator,
  ENUMS: {
    Layout: ColorSwatchPickerLayout,
    Size: ColorSwatchPickerSize,
    Variant: ColorSwatchPickerVariant,
  },
});

export namespace ColorSwatchPicker {
  export type Props = ColorSwatchPickerProps;

  export namespace Item {
    export type Props = ColorSwatchPickerItemProps;
  }

  export namespace Swatch {
    export type Props = ColorSwatchPickerSwatchProps;
  }

  export namespace Indicator {
    export type Props = ColorSwatchPickerIndicatorProps;
  }
}
