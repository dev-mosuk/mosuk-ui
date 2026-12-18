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

type NavigationMenuArrowBaseUIProps = Omit<
  BaseUINavigationMenu.Arrow.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuArrowProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuArrowBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuArrowBaseUIProps
  >;

export function NavigationMenuArrow<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuArrowProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUINavigationMenu.Arrow
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-arrow',
        styles.arrow,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Arrow>
  );
}
