import type { HeroSheetContextProps } from '@/blocks/hero-sheet/.partials/providers/context/context.interface';
import { createContext } from 'react';

export const HeroSheetContext = createContext<HeroSheetContextProps | null>(
  null,
);
