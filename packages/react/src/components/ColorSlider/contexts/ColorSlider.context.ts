import type { ColorSliderContextValue } from '@/components/ColorSlider/types/ColorSlider.types';
import { createContext } from 'react';

export const ColorSliderContext = createContext<ColorSliderContextValue>({});
