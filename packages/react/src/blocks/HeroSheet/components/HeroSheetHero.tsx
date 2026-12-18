'use client';

import { useHeroSheet } from '@/blocks/HeroSheet/hooks/useHeroSheet.hook';
import styles from '@/blocks/HeroSheet/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { ElementType, type ReactNode, type Ref } from 'react';

export type HeroSheetHeroProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function HeroSheetHero<C = 'div'>({
  as,
  ...rest
}: HeroSheetHeroProps<C>) {
  const { stageRef, isSwiping } = useHeroSheet();
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      ref={stageRef}
      data-swiping={isSwiping ? '' : undefined}
      className={classNames(
        'mosuk-hero-sheet-hero',
        styles.hero,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

HeroSheetHero.displayName = 'HeroSheet.Hero';
