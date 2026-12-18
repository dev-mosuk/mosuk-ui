import type { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import { createContext } from 'react';

export interface NavigationMenuContextProps {
  keepMounted?: boolean;
  container?: BaseUINavigationMenu.Portal.Props['container'];
}

export const NavigationMenuContext =
  createContext<NavigationMenuContextProps | null>(null);
