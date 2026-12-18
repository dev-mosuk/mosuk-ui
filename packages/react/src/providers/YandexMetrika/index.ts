import { YandexMetrikaProvider as BaseYandexMetrikaProvider } from '@/providers/YandexMetrika/provider';
import type { YandexMetrikaProviderProps } from '@/providers/YandexMetrika/provider.interface';
import { createElement } from 'react';

export const YandexMetrikaProvider = (props: YandexMetrikaProviderProps) => {
  return createElement(BaseYandexMetrikaProvider, props);
};

export namespace YandexMetrikaProvider {
  export type Props = YandexMetrikaProviderProps;
}
