import type { ColorSliderOrientation } from '@/components/ColorSlider/enums/ColorSlider.enums';
import type {
  ColorSliderRenderProps,
  ColorSliderProps as RacColorSliderRootProps,
  SliderOutputProps as RacSliderOutputProps,
  SliderTrackProps as RacSliderTrackProps,
} from 'react-aria-components/ColorSlider';
import type { ColorThumbProps as RacColorThumbProps } from 'react-aria-components/ColorThumb';
import type { ColorChannel, ColorSpace } from 'react-stately/Color';

type HSLChannel = 'hue' | 'saturation' | 'lightness' | 'alpha';
type HSBChannel = 'hue' | 'saturation' | 'brightness' | 'alpha';
type RGBChannel = 'red' | 'green' | 'blue' | 'alpha';
type HSLHSBSharedChannel = 'hue' | 'saturation';
type AlphaChannel = 'alpha';

export type ColorSliderChannelProps =
  | { channel: HSLChannel; colorSpace?: 'hsl' }
  | { channel: HSBChannel; colorSpace?: 'hsb' }
  | { channel: RGBChannel; colorSpace?: 'rgb' }
  | { channel: HSLHSBSharedChannel; colorSpace?: 'hsl' | 'hsb' }
  | { channel: AlphaChannel; colorSpace?: ColorSpace };

type ColorSliderOwnProps = {
  orientation?: ColorSliderOrientation | `${ColorSliderOrientation}`;
};

type ColorSliderRootBaseProps = ColorSliderOwnProps &
  Omit<
    RacColorSliderRootProps,
    'channel' | 'colorSpace' | 'orientation' | 'className'
  > & {
    className?: RacColorSliderRootProps['className'];
  };

export type ColorSliderProps = ColorSliderRootBaseProps &
  ColorSliderChannelProps;

export type ColorSliderOutputProps = Omit<RacSliderOutputProps, 'className'> & {
  className?: RacSliderOutputProps['className'];
};

export type ColorSliderTrackProps = Omit<RacSliderTrackProps, 'className'> & {
  className?: RacSliderTrackProps['className'];
};

export type ColorSliderThumbProps = Omit<RacColorThumbProps, 'className'> & {
  className?: RacColorThumbProps['className'];
};

export type ColorSliderContextValue = {
  channel?: string;
  state?: ColorSliderRenderProps;
};

export type {
  AlphaChannel,
  ColorChannel,
  ColorSpace,
  HSBChannel,
  HSLChannel,
  HSLHSBSharedChannel,
  RGBChannel,
};
