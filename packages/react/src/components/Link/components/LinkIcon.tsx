import { LINK_ICON_DEFAULT_AS } from '@/components/Link/constants/Link.constant';
import styles from '@/components/Link/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import { SquareArrowOutUpRight } from 'lucide-react';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

type LinkIconOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type LinkIconProps<C = 'span'> = LinkIconOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'style' | 'className' | 'children'>;

export function LinkIcon<C = 'span'>({
  as,
  ref,
  style,
  className,
  children,
  ...rest
}: LinkIconProps<C>) {
  const Component = (as ?? LINK_ICON_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      aria-hidden='true'
      style={style}
      className={classNames('mosuk-link-icon', styles.icon, className)}
    >
      {children ?? <SquareArrowOutUpRight />}
    </Component>
  );
}