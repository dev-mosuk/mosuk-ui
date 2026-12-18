import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import styles from '@/components/NavigationMenu/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuIconBaseUIProps = Omit<
  BaseUINavigationMenu.Icon.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuIconProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuIconBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuIconBaseUIProps
  >;

export function NavigationMenuIcon<C = 'span'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuIconProps<C>) {
  const Component = (as ?? 'span') as ElementType;

  return (
    <BaseUINavigationMenu.Icon
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-icon',
        styles.icon,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Icon>
  );
}
