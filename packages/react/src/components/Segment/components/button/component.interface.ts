import type { Button } from '@/components/Button';

export type SegmentButtonProps<C = 'button'> = Button.Props<C> & {
  value: any;
};
