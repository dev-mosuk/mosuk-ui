import type { Button } from '@/components/Button';

export type ToggleButtonProps<C = 'button'> = Button.Props<C> & {
  value: any;
};
