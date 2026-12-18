import { SegmentButton } from '@/components/Segment/components/button/component';
import { SegmentButtonProps } from '@/components/Segment/components/button/component.interface';
import { Segment as Component } from '@/components/Segment/components/component';
import type { SegmentProps } from '@/components/Segment/components/component.interface';
import { SegmentIndicator } from '@/components/Segment/components/indicator/component';
import { SegmentIndicatorProps } from '@/components/Segment/components/indicator/component.interface';
import { SegmentSeparator } from '@/components/Segment/components/separator/component';
import type { SegmentSeparatorProps } from '@/components/Segment/components/separator/component.interface';
import { SegmentVariant } from '@/components/Segment/enums/component.enums';

export const Segment = Object.assign(Component, {
  Button: SegmentButton,
  Indicator: SegmentIndicator,
  Separator: SegmentSeparator,
  ENUMS: {
    Variant: SegmentVariant,
  },
});

export namespace Segment {
  export type Props = SegmentProps;

  export namespace Button {
    export type Props<C = 'button'> = SegmentButtonProps<C>;
  }

  export namespace Indicator {
    export type Props<C = 'figure'> = SegmentIndicatorProps<C>;
  }

  export namespace Separator {
    export type Props = SegmentSeparatorProps;
  }
}
