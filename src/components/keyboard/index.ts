import { Keyboard as Component } from '@/components/keyboard/.partials/components/component';
import type { KeyboardProps } from '@/components/keyboard/.partials/components/component.interface';
import { KeyboardKey } from '@/components/keyboard/.partials/components/key/component';
import type { KeyboardKeyProps } from '@/components/keyboard/.partials/components/key/component.interface';
import { KeyboardSymbol } from '@/components/keyboard/.partials/components/symbol/component';
import type { KeyboardSymbolProps } from '@/components/keyboard/.partials/components/symbol/component.interface';
import type { KeyboardSymbolName } from '@/components/keyboard/.partials/constants/component.constants';
import { KeyboardVariant } from '@/components/keyboard/.partials/enums/component.enums';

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
