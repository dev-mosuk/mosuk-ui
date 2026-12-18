import { ColorSlider as Component } from '@/components/ColorSlider/components/ColorSlider';
import { ColorSliderOutput } from '@/components/ColorSlider/components/ColorSliderOutput';
import { ColorSliderThumb } from '@/components/ColorSlider/components/ColorSliderThumb';
import { ColorSliderTrack } from '@/components/ColorSlider/components/ColorSliderTrack';
import { ColorSliderOrientation } from '@/components/ColorSlider/enums/ColorSlider.enums';
import type {
  ColorSliderOutputProps,
  ColorSliderProps,
  ColorSliderThumbProps,
  ColorSliderTrackProps,
} from '@/components/ColorSlider/types/ColorSlider.types';

export const ColorSlider = Object.assign(Component, {
  Output: ColorSliderOutput,
  Track: ColorSliderTrack,
  Thumb: ColorSliderThumb,
  ENUMS: {
    Orientation: ColorSliderOrientation,
  },
});

export namespace ColorSlider {
  export type Props = ColorSliderProps;

  export namespace Output {
    export type Props = ColorSliderOutputProps;
  }

  export namespace Track {
    export type Props = ColorSliderTrackProps;
  }

  export namespace Thumb {
    export type Props = ColorSliderThumbProps;
  }
}
