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

type NavigationMenuContentBaseUIProps = Omit<
  BaseUINavigationMenu.Content.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuContentProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuContentBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuContentBaseUIProps
  >;

export function NavigationMenuContent<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: NavigationMenuContentProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUINavigationMenu.Content
      {...rest}
      className={classNames(
        'mosuk-navigation-menu-content',
        styles.content,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Content>
  );
}
