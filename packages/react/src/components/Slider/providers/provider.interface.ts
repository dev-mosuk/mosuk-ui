import type { SliderContextProps } from '@/components/Slider/contexts/context.interface';
import type { ReactNode } from 'react';

export interface SliderProviderProps extends SliderContextProps {
  children: ReactNode;
}
