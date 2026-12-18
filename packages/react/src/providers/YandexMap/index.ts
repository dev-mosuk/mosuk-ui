import { YandexMapProvider as BaseYandexMapProvider } from '@/providers/YandexMap/YandexMap.provider';
import type { YandexMapProviderProps } from '@/providers/YandexMap/YandexMap.provider';
import { createElement } from 'react';

export const YandexMapProvider = (props: YandexMapProviderProps) =>
  createElement(BaseYandexMapProvider, props);

export namespace YandexMapProvider {
  export type Props = YandexMapProviderProps;
}