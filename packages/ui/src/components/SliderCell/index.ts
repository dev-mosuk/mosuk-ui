import { CellSlider as Component } from '@/components/SliderCell/components/CellSlider';
import type { CellSliderProps } from '@/components/SliderCell/components/CellSlider';
import { CellSliderIndicator } from '@/components/SliderCell/components/CellSliderIndicator';
import type { CellSliderIndicatorProps } from '@/components/SliderCell/components/CellSliderIndicator';
import { CellSliderLabel } from '@/components/SliderCell/components/CellSliderLabel';
import type { CellSliderLabelProps } from '@/components/SliderCell/components/CellSliderLabel';
import { CellSliderThumb } from '@/components/SliderCell/components/CellSliderThumb';
import type { CellSliderThumbProps } from '@/components/SliderCell/components/CellSliderThumb';
import { CellSliderTrack } from '@/components/SliderCell/components/CellSliderTrack';
import type { CellSliderTrackProps } from '@/components/SliderCell/components/CellSliderTrack';
import { CellSliderValue } from '@/components/SliderCell/components/CellSliderValue';
import type { CellSliderValueProps } from '@/components/SliderCell/components/CellSliderValue';
import { CellSliderVariant } from '@/components/SliderCell/enums/SliderCell.enums';

export const CellSlider = Object.assign(Component, {
  Label: CellSliderLabel,
  Value: CellSliderValue,
  Track: CellSliderTrack,
  Indicator: CellSliderIndicator,
  Thumb: CellSliderThumb,
  ENUMS: {
    Variant: CellSliderVariant,
  },
});

export namespace CellSlider {
  export type Props = CellSliderProps;

  export namespace Label {
    export type Props = CellSliderLabelProps;
  }

  export namespace Value {
    export type Props = CellSliderValueProps;
  }

  export namespace Track {
    export type Props = CellSliderTrackProps;
  }

  export namespace Indicator {
    export type Props = CellSliderIndicatorProps;
  }

  export namespace Thumb {
    export type Props = CellSliderThumbProps;
  }
}