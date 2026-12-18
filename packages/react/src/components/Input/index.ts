import { Input as Component } from '@/components/Input/components/component';
import type { InputProps } from '@/components/Input/components/component.interface';
import {
  InputAnimation,
  InputPress,
  InputVariant,
} from '@/components/Input/enums/component.enums';

export const Input = Object.assign(Component, {
  ENUMS: {
    Variant: InputVariant,
    Press: InputPress,
    Animation: InputAnimation,
  },
});

export namespace Input {
  export type Props<C = 'input'> = InputProps<C>;
}
