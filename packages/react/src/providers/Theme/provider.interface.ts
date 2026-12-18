import type { Theme } from '@/providers/Theme/provider.enums';
import type { ReactNode } from 'react';

export interface ThemeProviderProps {
  children: ReactNode;
  storageKey?: string;
  defaultTheme?: Theme | `${Theme}`;
}
