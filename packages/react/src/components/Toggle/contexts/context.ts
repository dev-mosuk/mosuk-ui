import type { ToggleContextProps } from '@/components/Toggle/contexts/context.interface';
import { createContext } from 'react';

export const ToggleContext = createContext<ToggleContextProps | null>(null);
