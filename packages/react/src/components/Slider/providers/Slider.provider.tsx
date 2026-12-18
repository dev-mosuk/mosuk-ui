'use client';

import {
  SliderContext,
  type SliderContextProps,
} from '@/components/Slider/contexts/Slider.context';
import React, { type ReactNode } from 'react';

export interface SliderProviderProps extends SliderContextProps {
  children: ReactNode;
}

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