import type { MultiSelectContextProps } from '@/components/multi-select/.partials/contexts/context.interface';
import { createContext } from 'react';

export const MultiSelectContext =
  createContext<MultiSelectContextProps | null>(null);
