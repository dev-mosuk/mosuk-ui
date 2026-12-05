import type { SliderContextProps } from '@/components/slider/.partials/contexts/context.interface';
import { createContext } from 'react';

export const SliderContext = createContext<SliderContextProps | null>(null);
