import { Keyboard as Component } from '@/components/Keyboard/components/Keyboard';
import type { KeyboardProps } from '@/components/Keyboard/components/Keyboard';
import { KeyboardKey } from '@/components/Keyboard/components/KeyboardKey';
import type { KeyboardKeyProps } from '@/components/Keyboard/components/KeyboardKey';
import { KeyboardSymbol } from '@/components/Keyboard/components/KeyboardSymbol';
import type { KeyboardSymbolProps } from '@/components/Keyboard/components/KeyboardSymbol';
import type { KeyboardSymbolName } from '@/components/Keyboard/constants/Keyboard.constant';
import { KeyboardVariant } from '@/components/Keyboard/enums/Keyboard.enums';

export const Keyboard = Object.assign(Component, {
  Symbol: KeyboardSymbol,
  Key: KeyboardKey,
  ENUMS: {
    Variant: KeyboardVariant,
  },
});

export namespace Keyboard {
  export type Props<C = 'kbd'> = KeyboardProps<C>;
  export type SymbolName = KeyboardSymbolName;
  export type Variant = KeyboardVariant;

  export namespace Symbol {
    export type Props<C = 'abbr'> = KeyboardSymbolProps<C>;
  }

  export namespace Key {
    export type Props<C = 'span'> = KeyboardKeyProps<C>;
  }

  export namespace ENUMS {
    export type Variant = KeyboardVariant;
  }
}
