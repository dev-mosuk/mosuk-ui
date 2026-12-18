import type { ReactifiedModule } from '@yandex/ymaps3-types/reactify';
import { createContext } from 'react';

export type YandexMapContextProps = {
  api: ReactifiedModule<typeof ymaps3> | null;
  isLoading: boolean;
  error: string | null;
};

export const YandexMapContext = createContext<YandexMapContextProps | null>(
  null,
);