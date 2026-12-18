import { Observer as Component } from '@/components/Observer/components/component';
import type { ObserverProps as ComponentProps } from '@/components/Observer/components/component.interface';

export const Observer = Component;

export namespace Observer {
  export type Props<C = 'aside'> = ComponentProps<C>;
}
