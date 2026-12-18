import type { NavigationMenuContextProps } from '@/components/NavigationMenu/contexts/context.interface';
import { createContext } from 'react';

export const NavigationMenuContext =
  createContext<NavigationMenuContextProps | null>(null);
