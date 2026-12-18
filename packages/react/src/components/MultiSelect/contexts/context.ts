import type { MultiSelectContextProps } from '@/components/MultiSelect/contexts/context.interface';
import { createContext } from 'react';

export const MultiSelectContext =
  createContext<MultiSelectContextProps | null>(null);
