import type {
  TabsOrientation,
  TabsVariant,
} from '@/components/Tabs/enums/Tabs.enums';
import { createContext } from 'react';
import type { Swiper as SwiperClass } from 'swiper';

export interface TabsContextProps {
  size?: number;
  orientation: TabsOrientation | `${TabsOrientation}`;
  variant: TabsVariant | `${TabsVariant}`;
  value: any | null;
  setValue: (value: any) => void;
  activateOnFocus?: boolean;
  loopFocus?: boolean;
  setContentValues: (values: any[]) => void;
  setSwiper: (swiper: SwiperClass | null) => void;
  slideToValue: (value: any) => void;
}

export const TabsContext = createContext<TabsContextProps | null>(null);