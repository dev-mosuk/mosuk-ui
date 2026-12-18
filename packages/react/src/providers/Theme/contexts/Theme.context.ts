import type { Theme } from '@/providers/Theme/enums/Theme.enums';
import { createContext } from 'react';

export type ThemeContextProps = {
  theme: Theme;
  setTheme: (theme: Theme | `${Theme}`) => void;
};

export const ThemeContext = createContext<ThemeContextProps | null>(null);