import {
  NavigationMenuContext,
  type NavigationMenuContextProps,
} from '@/components/NavigationMenu/contexts/NavigationMenu.context';
import { useContext } from 'react';

export type UseNavigationMenuProps = NavigationMenuContextProps;

export function useNavigationMenu(): UseNavigationMenuProps {
  const context = useContext(NavigationMenuContext);

  if (!context) {
    throw new Error('useNavigationMenu must be used within NavigationMenu');
  }

  return context;
}
