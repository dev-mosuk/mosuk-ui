import { YandexMapProvider as BaseYandexMapProvider } from '@/providers/YandexMap/provider';
import type { YandexMapProviderProps } from '@/providers/YandexMap/provider.interface';
import { createElement } from 'react';

export const YandexMapProvider = (props: YandexMapProviderProps) => {
  return createElement(BaseYandexMapProvider, props);
};

export namespace YandexMapProvider {
  export type Props = YandexMapProviderProps;
}
