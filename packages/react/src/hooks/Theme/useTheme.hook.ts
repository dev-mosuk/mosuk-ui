import type { ThemeContextProps } from '@/providers/Theme/contexts/Theme.context';
import { ThemeContext } from '@/providers/Theme/contexts/Theme.context';
import { useContext } from 'react';

export type UseThemeProps = ThemeContextProps;

export function useTheme(): UseThemeProps {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within <ThemeProvider>');
  }

  return context;
}