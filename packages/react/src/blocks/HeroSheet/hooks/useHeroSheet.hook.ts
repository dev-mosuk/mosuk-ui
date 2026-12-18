import {
  HeroSheetContext,
  type HeroSheetContextProps,
} from '@/blocks/HeroSheet/contexts/HeroSheet.context';
import { useContext } from 'react';

export type UseHeroSheetProps = HeroSheetContextProps;

export function useHeroSheet(): UseHeroSheetProps {
  const context = useContext(HeroSheetContext);

  if (!context) {
    throw new Error('useHeroSheet must be used within HeroSheet');
  }

  return context;
}
