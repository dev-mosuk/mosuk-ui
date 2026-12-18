import { Slider as Component } from '@/components/Slider/components/Slider';
import type { SliderProps } from '@/components/Slider/components/Slider';
import { SliderIndicator } from '@/components/Slider/components/SliderIndicator';
import type { SliderIndicatorProps } from '@/components/Slider/components/SliderIndicator';
import { SliderSteps } from '@/components/Slider/components/SliderSteps';
import type { SliderStepsProps } from '@/components/Slider/components/SliderSteps';
import { SliderThumb } from '@/components/Slider/components/SliderThumb';
import type { SliderThumbProps } from '@/components/Slider/components/SliderThumb';
import { SliderTrack } from '@/components/Slider/components/SliderTrack';
import type { SliderTrackProps } from '@/components/Slider/components/SliderTrack';
import { SliderValue } from '@/components/Slider/components/SliderValue';
import type { SliderValueProps } from '@/components/Slider/components/SliderValue';
import { SliderVariant } from '@/components/Slider/enums/Slider.enums';

export const Slider = Object.assign(Component, {
  Value: SliderValue,
  Track: SliderTrack,
  Indicator: SliderIndicator,
  Steps: SliderSteps,
  Thumb: SliderThumb,
  ENUMS: {
    Variant: SliderVariant,
  },
});

export namespace Slider {
  export type Props = SliderProps;

  export namespace Value {
    export type Props = SliderValueProps;
  }

  export namespace Track {
    export type Props = SliderTrackProps;
  }

  export namespace Indicator {
    export type Props = SliderIndicatorProps;
  }

  export namespace Steps {
    export type Props = SliderStepsProps;
  }

  export namespace Thumb {
    export type Props = SliderThumbProps;
  }
}