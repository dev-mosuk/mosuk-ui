import { CellSlider as Component } from '@/components/SliderCell/components/component';
import { CellSliderProps } from '@/components/SliderCell/components/component.interface';
import { CellSliderIndicator } from '@/components/SliderCell/components/indicator/component';
import { CellSliderIndicatorProps } from '@/components/SliderCell/components/indicator/component.interface';
import { CellSliderLabel } from '@/components/SliderCell/components/label/component';
import { CellSliderLabelProps } from '@/components/SliderCell/components/label/component.interface';
import { CellSliderThumb } from '@/components/SliderCell/components/thumb/component';
import { CellSliderThumbProps } from '@/components/SliderCell/components/thumb/component.interface';
import { CellSliderTrack } from '@/components/SliderCell/components/track/component';
import { CellSliderTrackProps } from '@/components/SliderCell/components/track/component.interface';
import { CellSliderValue } from '@/components/SliderCell/components/value/component';
import { CellSliderValueProps } from '@/components/SliderCell/components/value/component.interface';
import { CellSliderVariant } from '@/components/SliderCell/enums/component.enums';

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
