import type { PopoverContextProps } from '@/components/Popover/contexts/context.interface';
import { createContext } from 'react';

export const PopoverContext = createContext<PopoverContextProps | null>(null);
