import { Hint as Component } from '@/components/Hint/components/Hint';
import type { HintProps } from '@/components/Hint/components/Hint';
import {
  HintAnimation,
  HintPress,
  HintVariant,
} from '@/components/Hint/enums/Hint.enums';

export const Hint = Object.assign(Component, {
  ENUMS: {
    Variant: HintVariant,
    Animation: HintAnimation,
    Press: HintPress,
  },
});

export namespace Hint {
  export type Props<C = 'p'> = HintProps<C>;
}