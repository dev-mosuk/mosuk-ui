import { Theme } from '@/providers/Theme/provider.enums';
import { ThemeProvider as BaseThemeProvider } from '@/providers/Theme/provider';
import type { ThemeProviderProps } from '@/providers/Theme/provider.interface';
import { createElement } from 'react';

export const ThemeProvider = Object.assign(
  (props: ThemeProviderProps) => createElement(BaseThemeProvider, props),
  {
    ENUMS: {
      Theme,
    },
  },
);

export namespace ThemeProvider {
  export type Props = ThemeProviderProps;
}

export { Theme };
export type { ThemeProviderProps };
