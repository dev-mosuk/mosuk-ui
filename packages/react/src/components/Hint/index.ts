import { Hint as Component } from '@/components/Hint/components/component';
import type { HintProps } from '@/components/Hint/components/component.interface';
import {
  HintAnimation,
  HintPress,
  HintVariant,
} from '@/components/Hint/enums/component.enums';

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
