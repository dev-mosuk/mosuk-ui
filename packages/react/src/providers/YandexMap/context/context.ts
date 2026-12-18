import { YandexMapContextProps } from '@/providers/YandexMap/context/context.interface';
import { createContext } from 'react';

export const YandexMapContext = createContext<YandexMapContextProps | null>(
  null,
);
