import { AvatarGroup as Component } from '@/components/AvatarGroup/components/component';
import type { AvatarGroupProps } from '@/components/AvatarGroup/components/component.interface';
import { AvatarGroupCount } from '@/components/AvatarGroup/components/count/component';
import type { AvatarGroupCountProps } from '@/components/AvatarGroup/components/count/component.interface';
import { AvatarGroupOverlap } from '@/components/AvatarGroup/enums/component.enums';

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
