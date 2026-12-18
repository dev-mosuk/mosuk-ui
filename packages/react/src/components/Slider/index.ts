import { Slider as Component } from '@/components/Slider/components/component';
import { SliderProps } from '@/components/Slider/components/component.interface';
import { SliderIndicator } from '@/components/Slider/components/indicator/component';
import { SliderIndicatorProps } from '@/components/Slider/components/indicator/component.interface';
import { SliderSteps } from '@/components/Slider/components/steps/component';
import { SliderStepsProps } from '@/components/Slider/components/steps/component.interface';
import { SliderThumb } from '@/components/Slider/components/thumb/component';
import { SliderThumbProps } from '@/components/Slider/components/thumb/component.interface';
import { SliderTrack } from '@/components/Slider/components/track/component';
import { SliderTrackProps } from '@/components/Slider/components/track/component.interface';
import { SliderValue } from '@/components/Slider/components/value/component';
import { SliderValueProps } from '@/components/Slider/components/value/component.interface';
import { SliderVariant } from '@/components/Slider/enums/component.enums';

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
