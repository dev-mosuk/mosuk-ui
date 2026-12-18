'use client';

import { SliderContext } from '@/components/Slider/contexts/context';
import type { SliderProviderProps } from '@/components/Slider/providers/provider.interface';
import React from 'react';

export function SliderProvider({
  children,
  min,
  max,
  step,
  values,
  orientation,
  thumbAlignment,
  isDisabled,
}: SliderProviderProps) {
  return (
    <SliderContext.Provider
      value={{
        min,
        max,
        step,
        values,
        orientation,
        thumbAlignment,
        isDisabled,
      }}
    >
      {children}
    </SliderContext.Provider>
  );
}
