import type { Theme } from '@/providers/Theme/provider.enums';

export interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme | `${Theme}`) => void;
}
