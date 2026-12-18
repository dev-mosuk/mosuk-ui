import type { ThemeContextProps } from '@/providers/Theme/context/context.interface';
import { createContext } from 'react';

export const ThemeContext = createContext<ThemeContextProps | null>(null);
