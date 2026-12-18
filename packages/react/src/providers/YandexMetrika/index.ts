import { YandexMetrikaProvider as BaseYandexMetrikaProvider } from '@/providers/YandexMetrika/YandexMetrika.provider';
import type { YandexMetrikaProviderProps } from '@/providers/YandexMetrika/YandexMetrika.provider';
import { createElement } from 'react';

export const YandexMetrikaProvider = (props: YandexMetrikaProviderProps) =>
  createElement(BaseYandexMetrikaProvider, props);

export namespace YandexMetrikaProvider {
  export type Props = YandexMetrikaProviderProps;
}