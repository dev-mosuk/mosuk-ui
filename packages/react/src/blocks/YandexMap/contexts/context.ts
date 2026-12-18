import type { YMapZoomContextProps } from '@/blocks/YandexMap/contexts/context.interface';
import { createContext } from 'react';

export const YMapZoomContext = createContext<YMapZoomContextProps | null>(null);
