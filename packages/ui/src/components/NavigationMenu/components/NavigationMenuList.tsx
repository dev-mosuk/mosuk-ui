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

type NavigationMenuListBaseUIProps = Omit<
  BaseUINavigationMenu.List.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuListProps<C = 'ul'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuListBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuListBaseUIProps
  >;

export function NavigationMenuList<C = 'ul'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuListProps<C>) {
  const Component = (as ?? 'ul') as ElementType;

  return (
    <BaseUINavigationMenu.List
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-list',
        styles.list,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.List>
  );
}
