import { ScrollShadow as Component } from '@/components/ScrollShadow/components/ScrollShadow';
import {
  ScrollShadowProps,
  ScrollShadowVisibility,
} from '@/components/ScrollShadow/components/ScrollShadow';
import { ScrollShadowVariant } from '@/components/ScrollShadow/enums/ScrollShadow.enums';

export const ScrollShadow = Object.assign(Component, {
  ENUMS: {
    Variant: ScrollShadowVariant,
  },
});

export namespace ScrollShadow {
  export type Props = ScrollShadowProps;
  export type Visibility = ScrollShadowVisibility;
}
