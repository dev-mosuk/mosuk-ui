import type { SliderContextProps } from '@/components/Slider/contexts/context.interface';
import { createContext } from 'react';

export const SliderContext = createContext<SliderContextProps | null>(null);
