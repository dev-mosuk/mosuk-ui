import type { Swiper } from '@/components/Swiper';
import type { TabsContentVariant } from '@/components/Tabs/enums/component.enums';
import { ComponentPropsWithoutRef } from 'react';

export type TabsContentProps = Omit<
  Swiper.Props,
  'children' | 'onSwiper' | 'slidesPerView' | 'initialSlide' | 'direction'
> &
  Pick<ComponentPropsWithoutRef<'div'>, 'children' | 'className' | 'style'> & {
    variant?: TabsContentVariant | `${TabsContentVariant}`;
    isShadow?: boolean;
  };
