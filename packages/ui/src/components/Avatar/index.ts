import { Avatar as Component } from '@/components/Avatar/components/Avatar';
import type { AvatarProps } from '@/components/Avatar/components/Avatar';
import { AvatarFallback } from '@/components/Avatar/components/AvatarFallback';
import type { AvatarFallbackProps } from '@/components/Avatar/components/AvatarFallback';
import { AvatarView } from '@/components/Avatar/components/AvatarView';
import type { AvatarViewProps } from '@/components/Avatar/components/AvatarView';
import {
  AvatarAnimation,
  AvatarPress,
  AvatarVariant,
} from '@/components/Avatar/enums/Avatar.enums';

export const Avatar = Object.assign(Component, {
  View: AvatarView,
  Fallback: AvatarFallback,
  ENUMS: {
    Variant: AvatarVariant,
    Animation: AvatarAnimation,
    Press: AvatarPress,
  },
});

export namespace Avatar {
  export type Props<C = 'div'> = AvatarProps<C>;

  export namespace View {
    export type Props<C = 'img'> = AvatarViewProps<C>;
  }

  export namespace Fallback {
    export type Props<C = 'span'> = AvatarFallbackProps<C>;
  }
}
