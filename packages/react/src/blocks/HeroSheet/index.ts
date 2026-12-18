import { HeroSheet as Component } from '@/blocks/HeroSheet/components/HeroSheet';
import type { HeroSheetProps } from '@/blocks/HeroSheet/components/HeroSheet';
import { HeroSheetBackdrop } from '@/blocks/HeroSheet/components/HeroSheetBackdrop';
import type { HeroSheetBackdropProps } from '@/blocks/HeroSheet/components/HeroSheetBackdrop';
import { HeroSheetHero } from '@/blocks/HeroSheet/components/HeroSheetHero';
import type { HeroSheetHeroProps } from '@/blocks/HeroSheet/components/HeroSheetHero';
import { HeroSheetSheet } from '@/blocks/HeroSheet/components/HeroSheetSheet';
import type { HeroSheetSheetProps } from '@/blocks/HeroSheet/components/HeroSheetSheet';
import { HeroSheetSheetHandle } from '@/blocks/HeroSheet/components/HeroSheetSheetHandle';
import type { HeroSheetSheetHandleProps } from '@/blocks/HeroSheet/components/HeroSheetSheetHandle';
import {
  HeroSheetDirection,
  HeroSheetMode,
  HeroSheetVariant,
} from '@/blocks/HeroSheet/enums/HeroSheet.enums';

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
  export type Props<C = 'div'> = HeroSheetProps<C>;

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
