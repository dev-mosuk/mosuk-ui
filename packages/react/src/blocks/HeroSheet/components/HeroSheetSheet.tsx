'use client';

import { HERO_SHEET_SHEET_MARKER } from '@/blocks/HeroSheet/constants/HeroSheet.constant';
import { useHeroSheet } from '@/blocks/HeroSheet/hooks/useHeroSheet.hook';
import styles from '@/blocks/HeroSheet/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { ElementType, type ReactNode, type Ref } from 'react';

export type HeroSheetSheetProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function HeroSheetSheet<C = 'div'>({
  as,
  ...rest
}: HeroSheetSheetProps<C>) {
  const { direction, variant, isSwiping } = useHeroSheet();
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      {...{ [HERO_SHEET_SHEET_MARKER]: '' }}
      data-direction={direction}
      data-variant={variant}
      data-swiping={isSwiping ? '' : undefined}
      className={classNames(
        'mosuk-hero-sheet-sheet',
        styles.sheet,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

HeroSheetSheet.displayName = 'HeroSheet.Sheet';
