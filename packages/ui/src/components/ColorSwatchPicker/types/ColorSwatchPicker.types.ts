import type {
  ColorSwatchPickerLayout,
  ColorSwatchPickerSize,
  ColorSwatchPickerVariant,
} from '@/components/ColorSwatchPicker/enums/ColorSwatchPicker.enums';
import type { ReactNode } from 'react';
import type { ColorSwatchProps as RacColorSwatchProps } from 'react-aria-components/ColorSwatch';
import type {
  ColorSwatchPickerItemRenderProps,
  ColorSwatchPickerItemProps as RacColorSwatchPickerItemProps,
  ColorSwatchPickerProps as RacColorSwatchPickerProps,
} from 'react-aria-components/ColorSwatchPicker';
import type { Color } from 'react-stately/Color';

type ColorSwatchPickerOwnProps = {
  layout?: ColorSwatchPickerLayout | `${ColorSwatchPickerLayout}`;
  size?: ColorSwatchPickerSize | `${ColorSwatchPickerSize}`;
  variant?: ColorSwatchPickerVariant | `${ColorSwatchPickerVariant}`;
};

export type ColorSwatchPickerProps = ColorSwatchPickerOwnProps &
  Omit<RacColorSwatchPickerProps, 'className'> & {
    className?: RacColorSwatchPickerProps['className'];
  };

export type ColorSwatchPickerItemProps = Omit<
  RacColorSwatchPickerItemProps,
  'className'
> & {
  className?: RacColorSwatchPickerItemProps['className'];
};

export type ColorSwatchPickerSwatchProps = Omit<
  RacColorSwatchProps,
  'className'
> & {
  className?: RacColorSwatchProps['className'];
};

export type ColorSwatchPickerIndicatorProps = {
  children?:
    | ReactNode
    | ((props: ColorSwatchPickerItemRenderProps) => ReactNode);
  className?: string;
};

export type { Color, ColorSwatchPickerItemRenderProps };
