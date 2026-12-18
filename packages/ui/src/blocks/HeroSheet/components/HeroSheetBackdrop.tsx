'use client';

import { useHeroSheet } from '@/blocks/HeroSheet/hooks/useHeroSheet.hook';
import styles from '@/blocks/HeroSheet/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { ElementType, type ReactNode, type Ref } from 'react';

export type HeroSheetBackdropProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function HeroSheetBackdrop<C = 'div'>({
  as,
  ...rest
}: HeroSheetBackdropProps<C>) {
  const { isSwiping } = useHeroSheet();
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      aria-hidden
      data-swiping={isSwiping ? '' : undefined}
      className={classNames(
        'mosuk-hero-sheet-backdrop',
        styles.backdrop,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
