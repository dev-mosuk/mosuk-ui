import { YandexMetrikaContextProps } from '@/providers/YandexMetrika/context/context.interface';
import { createContext } from 'react';

export const YandexMetrikaContext =
  createContext<YandexMetrikaContextProps | null>(null);
