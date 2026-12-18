import { AvatarGroup as Component } from '@/components/AvatarGroup/components/AvatarGroup';
import type { AvatarGroupProps } from '@/components/AvatarGroup/components/AvatarGroup';
import { AvatarGroupCount } from '@/components/AvatarGroup/components/AvatarGroupCount';
import type { AvatarGroupCountProps } from '@/components/AvatarGroup/components/AvatarGroupCount';
import { AvatarGroupOverlap } from '@/components/AvatarGroup/enums/AvatarGroup.enums';

export const AvatarGroup = Object.assign(Component, {
  Count: AvatarGroupCount,
  ENUMS: {
    Overlap: AvatarGroupOverlap,
  },
});

export namespace AvatarGroup {
  export type Props<C = 'nav'> = AvatarGroupProps<C>;

  export namespace Count {
    export type Props = AvatarGroupCountProps;
  }
}
