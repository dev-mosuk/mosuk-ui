'use client';

import { HeroSheetProps } from '@/blocks/hero-sheet/.partials/components/component.interface';
import {
  HERO_SHEET_DEFAULT_CLOSE_THRESHOLD,
  HERO_SHEET_DEFAULT_DIRECTION,
  HERO_SHEET_DEFAULT_IS_DISABLED,
  HERO_SHEET_DEFAULT_MODE,
  HERO_SHEET_DEFAULT_OPEN_THRESHOLD,
  HERO_SHEET_DEFAULT_VARIANT,
} from '@/blocks/hero-sheet/.partials/constants/component.constants';
import { useHeroSheet } from '@/blocks/hero-sheet/.partials/hooks/hook';
import { HeroSheetProvider } from '@/blocks/hero-sheet/.partials/providers/provider';
import styles from '@/blocks/hero-sheet/.partials/styles/component.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

function HeroSheetRootHost<C = 'div'>({
  as,
  children,
  ...rest
}: Omit<
  HeroSheetProps<C>,
  | 'direction'
  | 'variant'
  | 'mode'
  | 'openThreshold'
  | 'closeThreshold'
  | 'progress'
  | 'isDisabled'
  | 'isOpen'
  | 'onOpenChange'
  | 'onProgressChange'
>) {
  const { direction, variant, rootRef, isSwiping, progress } = useHeroSheet();
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      ref={rootRef}
      data-direction={direction}
      data-variant={variant}
      data-progress={progress}
      data-swiping={isSwiping ? '' : undefined}
      className={classNames(
        'mosuk-hero-sheet',
        'group/hero-sheet',
        styles.heroSheet,
        rest?.className,
      )}
    >
      {children}
    </Component>
  );
}

export function HeroSheet<C = 'div'>({
  direction = HERO_SHEET_DEFAULT_DIRECTION,
  variant = HERO_SHEET_DEFAULT_VARIANT,
  mode = HERO_SHEET_DEFAULT_MODE,
  openThreshold = HERO_SHEET_DEFAULT_OPEN_THRESHOLD,
  closeThreshold = HERO_SHEET_DEFAULT_CLOSE_THRESHOLD,
  progress,
  isDisabled = HERO_SHEET_DEFAULT_IS_DISABLED,
  isOpen,
  onOpenChange,
  onProgressChange,
  children,
  ...rest
}: HeroSheetProps<C>) {
  return (
    <HeroSheetProvider
      direction={direction}
      variant={variant}
      mode={mode}
      openThreshold={openThreshold}
      closeThreshold={closeThreshold}
      progress={progress}
      isDisabled={isDisabled}
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      onProgressChange={onProgressChange}
    >
      <HeroSheetRootHost {...(rest as HeroSheetProps<C>)}>
        {children}
      </HeroSheetRootHost>
    </HeroSheetProvider>
  );
}
