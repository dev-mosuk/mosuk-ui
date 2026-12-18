import { ToastsProvider as BaseToastsProvider } from '@/providers/Toasts/Toasts.provider';
import type { ToastsProviderProps } from '@/providers/Toasts/Toasts.provider';
import { createElement } from 'react';

export const ToastsProvider = (props: ToastsProviderProps) => {
  return createElement(BaseToastsProvider, props);
};

export namespace ToastsProvider {
  export type Props = ToastsProviderProps;
}