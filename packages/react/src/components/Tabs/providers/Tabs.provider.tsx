'use client';

import type { TabsContextProps } from '@/components/Tabs/contexts/Tabs.context';
import { TabsContext } from '@/components/Tabs/contexts/Tabs.context';
import type { ReactNode } from 'react';
import React, { useCallback, useMemo, useRef } from 'react';
import type { Swiper as SwiperClass } from 'swiper';

export interface TabsProviderProps {
  children?: ReactNode;
  size?: TabsContextProps['size'];
  orientation: TabsContextProps['orientation'];
  variant: TabsContextProps['variant'];
  value: TabsContextProps['value'];
  setValue: TabsContextProps['setValue'];
  activateOnFocus?: TabsContextProps['activateOnFocus'];
  loopFocus?: TabsContextProps['loopFocus'];
}

export function TabsProvider({
  children,
  size,
  orientation,
  variant,
  value,
  setValue,
  activateOnFocus,
  loopFocus,
}: TabsProviderProps) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const contentValuesRef = useRef<any[]>([]);
  const valueRef = useRef(value);
  valueRef.current = value;

  const slideToValue = useCallback((next: any) => {
    const index = contentValuesRef.current.indexOf(next);
    const swiper = swiperRef.current;

    if (index < 0 || !swiper || swiper.activeIndex === index) {
      return;
    }

    swiper.slideTo(index);
  }, []);

  const setSwiper = useCallback(
    (swiper: SwiperClass | null) => {
      swiperRef.current = swiper;
      if (swiper) {
        slideToValue(valueRef.current);
      }
    },
    [slideToValue],
  );

  const setContentValues = useCallback(
    (values: any[]) => {
      contentValuesRef.current = values;
      slideToValue(valueRef.current);
    },
    [slideToValue],
  );

  const contextValue = useMemo(
    () => ({
      size,
      orientation,
      variant,
      value,
      setValue,
      activateOnFocus,
      loopFocus,
      setContentValues,
      setSwiper,
      slideToValue,
    }),
    [
      size,
      orientation,
      variant,
      value,
      setValue,
      activateOnFocus,
      loopFocus,
      setContentValues,
      setSwiper,
      slideToValue,
    ],
  );

  return (
    <TabsContext.Provider value={contextValue}>{children}</TabsContext.Provider>
  );
}
