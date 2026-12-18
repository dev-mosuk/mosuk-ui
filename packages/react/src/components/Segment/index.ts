import { SegmentButton } from '@/components/Segment/components/SegmentButton';
import type { SegmentButtonProps } from '@/components/Segment/components/SegmentButton';
import { Segment as Component } from '@/components/Segment/components/Segment';
import type { SegmentProps } from '@/components/Segment/components/Segment';
import { SegmentIndicator } from '@/components/Segment/components/SegmentIndicator';
import type { SegmentIndicatorProps } from '@/components/Segment/components/SegmentIndicator';
import { SegmentSeparator } from '@/components/Segment/components/SegmentSeparator';
import type { SegmentSeparatorProps } from '@/components/Segment/components/SegmentSeparator';
import { SegmentVariant } from '@/components/Segment/enums/Segment.enums';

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