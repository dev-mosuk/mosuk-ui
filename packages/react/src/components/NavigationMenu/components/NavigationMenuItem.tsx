import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuItemBaseUIProps = Omit<
  BaseUINavigationMenu.Item.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuItemProps<C = 'li'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuItemBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuItemBaseUIProps
  >;

export function NavigationMenuItem<C = 'li'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuItemProps<C>) {
  const Component = (as ?? 'li') as ElementType;

  return (
    <BaseUINavigationMenu.Item
      {...rest}
      className={classNames('mosuk-navigation-menu-item', className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Item>
  );
}
