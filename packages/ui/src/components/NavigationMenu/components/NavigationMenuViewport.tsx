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

type NavigationMenuViewportBaseUIProps = Omit<
  BaseUINavigationMenu.Viewport.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuViewportProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuViewportBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuViewportBaseUIProps
  >;

export function NavigationMenuViewport<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuViewportProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUINavigationMenu.Viewport
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-viewport',
        styles.viewport,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Viewport>
  );
}
