import type { YMapZoomContextProps } from '@/blocks/yandex-map/.partials/contexts/context.interface';
import { createContext } from 'react';

export const YMapZoomContext = createContext<YMapZoomContextProps | null>(null);
