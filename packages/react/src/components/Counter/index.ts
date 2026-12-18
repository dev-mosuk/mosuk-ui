import { Counter as Component } from '@/components/Counter/components/component';
import type { CounterProps } from '@/components/Counter/components/component.interface';
import { CounterAnimation } from '@/components/Counter/enums/component.enums';

export const Counter = Object.assign(Component, {
  ENUMS: {
    Animation: CounterAnimation,
  },
});

export namespace Counter {
  export type Props<C = 'span'> = CounterProps<C>;
}
