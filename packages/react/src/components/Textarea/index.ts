import { Textarea as Component } from '@/components/Textarea/components/Textarea';
import type { TextareaProps } from '@/components/Textarea/components/Textarea';
import {
  TextareaAnimation,
  TextareaPress,
  TextareaVariant,
} from '@/components/Textarea/enums/Textarea.enums';

export const Textarea = Object.assign(Component, {
  ENUMS: {
    Variant: TextareaVariant,
    Press: TextareaPress,
    Animation: TextareaAnimation,
  },
});

export namespace Textarea {
  export type Props<C = 'textarea'> = TextareaProps<C>;
}
