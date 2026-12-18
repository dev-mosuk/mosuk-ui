import type { Button } from '@/components/Button';

export type TabsHeaderItemProps<C = 'button'> = Button.Props<C> & {
  value: any;
};
