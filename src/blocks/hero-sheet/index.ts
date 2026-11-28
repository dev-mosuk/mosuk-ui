import { HeroSheetBackdrop } from '@/blocks/hero-sheet/.partials/components/backdrop/component';
import { HeroSheetBackdropProps } from '@/blocks/hero-sheet/.partials/components/backdrop/component.interface';
import { HeroSheet as Component } from '@/blocks/hero-sheet/.partials/components/component';
import { HeroSheetProps as ComponentProps } from '@/blocks/hero-sheet/.partials/components/component.interface';
import { HeroSheetSheetHandle } from '@/blocks/hero-sheet/.partials/components/sheet-handle/component';
import { HeroSheetSheetHandleProps } from '@/blocks/hero-sheet/.partials/components/sheet-handle/component.interface';
import { HeroSheetSheet } from '@/blocks/hero-sheet/.partials/components/sheet/component';
import { HeroSheetSheetProps } from '@/blocks/hero-sheet/.partials/components/sheet/component.interface';
import { HeroSheetHero } from '@/blocks/hero-sheet/.partials/components/hero/component';
import { HeroSheetHeroProps } from '@/blocks/hero-sheet/.partials/components/hero/component.interface';
import {
  HeroSheetDirection,
  HeroSheetMode,
  HeroSheetVariant,
} from '@/blocks/hero-sheet/.partials/enums/component.enums';

export const HeroSheet = Object.assign(Component, {
  Hero: HeroSheetHero,
  Backdrop: HeroSheetBackdrop,
  Sheet: Object.assign(HeroSheetSheet, {
    Handle: HeroSheetSheetHandle,
  }),
  ENUMS: {
    Direction: HeroSheetDirection,
    Variant: HeroSheetVariant,
    Mode: HeroSheetMode,
  },
});

export namespace HeroSheet {
  export type Props<C = 'div'> = ComponentProps<C>;

  export namespace Hero {
    export type Props<C = 'div'> = HeroSheetHeroProps<C>;
  }

  export namespace Backdrop {
    export type Props<C = 'div'> = HeroSheetBackdropProps<C>;
  }

  export namespace Sheet {
    export type Props<C = 'div'> = HeroSheetSheetProps<C>;

    export namespace Handle {
      export type Props<C = 'div'> = HeroSheetSheetHandleProps<C>;
    }
  }
}
