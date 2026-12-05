import type { ToggleContextProps } from '@/components/toggle/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ToggleContext = createContext<ToggleContextProps | null>(null);
