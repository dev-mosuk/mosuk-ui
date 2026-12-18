import { createContext } from 'react';

export type YandexMetrikaContextProps = {
  ym: ((...args: any[]) => void) | null;
  id: string | null;
  isLoading: boolean;
};

export const YandexMetrikaContext = createContext<YandexMetrikaContextProps | null>(
  null,
);