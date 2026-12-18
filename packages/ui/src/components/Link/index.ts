import { Link as Component } from '@/components/Link/components/Link';
import type { LinkProps } from '@/components/Link/components/Link';
import { LinkIcon } from '@/components/Link/components/LinkIcon';
import type { LinkIconProps } from '@/components/Link/components/LinkIcon';
import {
  LinkUnderline,
  LinkVariant,
} from '@/components/Link/enums/Link.enums';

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