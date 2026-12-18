import type { SelectContextProps } from '@/components/Select/contexts/context.interface';
import { createContext } from 'react';

export const SelectContext = createContext<SelectContextProps | null>(null);
