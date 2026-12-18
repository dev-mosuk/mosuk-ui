import { Observer as Component } from '@/components/Observer/components/Observer';
import type { ObserverProps as ComponentProps } from '@/components/Observer/components/Observer';

export const Observer = Component;

export namespace Observer {
  export type Props<C = 'aside'> = ComponentProps<C>;
}
