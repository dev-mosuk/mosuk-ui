import {
  ARTICLE_DEFAULT_AS,
  ARTICLE_DEFAULT_IS_DISABLED,
  ARTICLE_DEFAULT_ORIENTATION,
} from '@/components/Article/constants/Article.constant';
import styles from '@/components/Article/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ArticleOrientation } from '@/components/Article/enums/Article.enums';
import type { PropsOf } from '@/types/props-of';
import type {
  CSSProperties,
  ElementType,
  ReactNode,
  Ref,
} from 'react';

export type ArticleProps<C = 'article'> = {
  as?: C;
  ref?: Ref<any>;
  orientation?: ArticleOrientation | `${ArticleOrientation}`;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'style' | 'children'>;

export function Article<C = 'article'>({
  as,
  orientation = ARTICLE_DEFAULT_ORIENTATION,
  isDisabled = ARTICLE_DEFAULT_IS_DISABLED,
  ...rest
}: ArticleProps<C>) {
  const Component = (as ?? ARTICLE_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      data-orientation={orientation}
      data-disabled={isDisabled || undefined}
      aria-disabled={isDisabled || undefined}
      className={classNames(
        'mosuk-article',
        'group/article',
        styles.article,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

