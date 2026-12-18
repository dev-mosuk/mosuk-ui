import { ScrollShadow as Component } from '@/components/ScrollShadow/components/component';
import {
  ScrollShadowProps,
  ScrollShadowVisibility,
} from '@/components/ScrollShadow/components/component.interface';
import { ScrollShadowVariant } from '@/components/ScrollShadow/enums/component.enums';

export const ScrollShadow = Object.assign(Component, {
  ENUMS: {
    Variant: ScrollShadowVariant,
  },
});

export namespace ScrollShadow {
  export type Props = ScrollShadowProps;
  export type Visibility = ScrollShadowVisibility;
}
