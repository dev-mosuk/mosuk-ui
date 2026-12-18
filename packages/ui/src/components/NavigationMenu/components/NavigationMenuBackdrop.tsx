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

type NavigationMenuBackdropBaseUIProps = Omit<
  BaseUINavigationMenu.Backdrop.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuBackdropProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuBackdropBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuBackdropBaseUIProps
  >;

export function NavigationMenuBackdrop<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuBackdropProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUINavigationMenu.Backdrop
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-backdrop',
        styles.backdrop,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Backdrop>
  );
}
