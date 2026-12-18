import { Counter as Component } from '@/components/Counter/components/Counter';
import type { CounterProps } from '@/components/Counter/components/Counter';
import { CounterAnimation } from '@/components/Counter/enums/Counter.enums';

export const Counter = Object.assign(Component, {
  ENUMS: {
    Animation: CounterAnimation,
  },
});

export namespace Counter {
  export type Props<C = 'span'> = CounterProps<C>;
}
