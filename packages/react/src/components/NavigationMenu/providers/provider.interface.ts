import type { NavigationMenuContextProps } from '@/components/NavigationMenu/contexts/context.interface';
import type { ReactNode } from 'react';

export interface NavigationMenuProviderProps extends NavigationMenuContextProps {
  children?: ReactNode;
}
