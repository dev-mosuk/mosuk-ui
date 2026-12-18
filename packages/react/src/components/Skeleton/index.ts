import { Skeleton as Component } from '@/components/Skeleton/components/component';
import type { SkeletonProps as ComponentProps } from '@/components/Skeleton/components/component.interface';
import {
  SkeletonAnimation,
  SkeletonVariant,
} from '@/components/Skeleton/enums/component.enums';

export const Skeleton = Object.assign(Component, {
  ENUMS: {
    Animation: SkeletonAnimation,
    Variant: SkeletonVariant,
  },
});

export namespace Skeleton {
  export type Props<C = 'div'> = ComponentProps<C>;
}
