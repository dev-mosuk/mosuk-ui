import { Skeleton as Component } from '@/components/Skeleton/components/Skeleton';
import type { SkeletonProps } from '@/components/Skeleton/components/Skeleton';
import {
  SkeletonAnimation,
  SkeletonVariant,
} from '@/components/Skeleton/enums/Skeleton.enums';

export const Skeleton = Object.assign(Component, {
  ENUMS: {
    Animation: SkeletonAnimation,
    Variant: SkeletonVariant,
  },
});

export namespace Skeleton {
  export type Props<C = 'div'> = SkeletonProps<C>;
}