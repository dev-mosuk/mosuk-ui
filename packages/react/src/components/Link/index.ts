import { Link as Component } from '@/components/Link/components/component';
import type { LinkProps } from '@/components/Link/components/component.interface';
import { LinkIcon } from '@/components/Link/components/icon/component';
import type { LinkIconProps } from '@/components/Link/components/icon/component.interface';
import {
  LinkUnderline,
  LinkVariant,
} from '@/components/Link/enums/component.enums';

export const Link = Object.assign(Component, {
  Icon: LinkIcon,
  ENUMS: {
    Variant: LinkVariant,
    Underline: LinkUnderline,
  },
});

export namespace Link {
  export type Props<C = 'a'> = LinkProps<C>;

  export namespace Icon {
    export type Props<C = 'span'> = LinkIconProps<C>;
  }
}
