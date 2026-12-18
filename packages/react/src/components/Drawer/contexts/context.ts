import type { DrawerContextProps } from '@/components/Drawer/contexts/context.interface';
import { createContext } from 'react';

export const DrawerContext = createContext<DrawerContextProps | null>(null);
