import { Button as Component } from '@/components/Button/components/Button';
import type { ButtonProps } from '@/components/Button/components/Button';
import {
  ButtonAnimation,
  ButtonFormat,
  ButtonPress,
  ButtonVariant,
} from '@/components/Button/enums/Button.enums';

export const Button = Object.assign(Component, {
  ENUMS: {
    Variant: ButtonVariant,
    Format: ButtonFormat,
    Press: ButtonPress,
    Animation: ButtonAnimation,
  },
});

export namespace Button {
  export type Props<C = 'button'> = ButtonProps<C>;
}