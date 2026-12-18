import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import { NavigationMenuProvider } from '@/components/NavigationMenu/providers/NavigationMenu.provider';
import React from 'react';

type NavigationMenuOwnProps = {
  keepMounted?: boolean;
  container?: BaseUINavigationMenu.Portal.Props['container'];
};

export type NavigationMenuProps = NavigationMenuOwnProps &
  BaseUINavigationMenu.Root.Props;

export function NavigationMenu({
  keepMounted,
  container,
  children,
  ...rest
}: NavigationMenuProps) {
  return (
    <NavigationMenuProvider keepMounted={keepMounted} container={container}>
      <BaseUINavigationMenu.Root {...rest}>
        {children}
      </BaseUINavigationMenu.Root>
    </NavigationMenuProvider>
  );
}
