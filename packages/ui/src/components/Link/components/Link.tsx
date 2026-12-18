import {
  LINK_DEFAULT_AS,
  LINK_DEFAULT_IS_DISABLED,
  LINK_DEFAULT_UNDERLINE,
  LINK_DEFAULT_VARIANT,
} from '@/components/Link/constants/Link.constant';
import type {
  LinkUnderline,
  LinkVariant,
} from '@/components/Link/enums/Link.enums';
import styles from '@/components/Link/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

type LinkOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  variant?: LinkVariant | `${LinkVariant}`;
  underline?: LinkUnderline | `${LinkUnderline}`;
  isDisabled?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type LinkProps<C = 'a'> = LinkOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'style' | 'className' | 'children'>;

export function Link<C = 'a'>({
  as,
  ref,
  variant = LINK_DEFAULT_VARIANT,
  underline = LINK_DEFAULT_UNDERLINE,
  isDisabled = LINK_DEFAULT_IS_DISABLED,
  style,
  className,
  children,
  ...rest
}: LinkProps<C>) {
  const Component = (as ?? LINK_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      data-variant={variant}
      data-underline={underline}
      data-disabled={isDisabled || undefined}
      aria-disabled={isDisabled || undefined}
      {...(isDisabled ? { tabIndex: -1 } : null)}
      style={style}
      className={classNames('mosuk-link', 'group/link', styles.link, className)}
    >
      {children}
    </Component>
  );
}