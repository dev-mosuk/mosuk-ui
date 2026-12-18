import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import { NAVIGATION_MENU_LINK_DEFAULT_IS_ACTIVE } from '@/components/NavigationMenu/constants/NavigationMenu.constant';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuLinkBaseUIProps = Omit<
  BaseUINavigationMenu.Link.Props,
  'render' | 'className' | 'style' | 'children' | 'ref' | 'active'
>;

export type NavigationMenuLinkProps<C = 'a'> = {
  as?: C;
  ref?: Ref<any>;
  isActive?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuLinkBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuLinkBaseUIProps
  >;

export function NavigationMenuLink<C = 'a'>({
  as,
  ref,
  isActive = NAVIGATION_MENU_LINK_DEFAULT_IS_ACTIVE,
  className,
  children,
  ...rest
}: NavigationMenuLinkProps<C>) {
  const Component = (as ?? 'a') as ElementType;

  return (
    <BaseUINavigationMenu.Link
      {...rest}
      active={isActive}
      className={classNames('mosuk-navigation-menu-link', className)}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Link>
  );
}
