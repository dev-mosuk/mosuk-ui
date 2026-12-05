import type { SelectContextProps } from '@/components/select/.partials/contexts/context.interface';
import { createContext } from 'react';

export const SelectContext = createContext<SelectContextProps | null>(null);
