import type { HeroSheetContextProps } from '@/blocks/hero-sheet/.partials/contexts/context.interface';
import { createContext } from 'react';

export const HeroSheetContext = createContext<HeroSheetContextProps | null>(
  null,
);
