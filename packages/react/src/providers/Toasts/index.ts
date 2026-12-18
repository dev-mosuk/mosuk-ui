import { ToastsProvider as BaseToastsProvider } from '@/providers/Toasts/provider';
import type { ToastsProviderProps } from '@/providers/Toasts/provider.interface';
import { createElement } from 'react';

export const ToastsProvider = (props: ToastsProviderProps) => {
  return createElement(BaseToastsProvider, props);
};

export namespace ToastsProvider {
  export type Props = ToastsProviderProps;
}
