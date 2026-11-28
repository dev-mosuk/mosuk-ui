import { HeroSheetSheetProps } from '@/blocks/hero-sheet/.partials/components/sheet/component.interface';
import { HERO_SHEET_SHEET_MARKER } from '@/blocks/hero-sheet/.partials/constants/component.constants';
import { useHeroSheet } from '@/blocks/hero-sheet/.partials/hooks/hook';
import styles from '@/blocks/hero-sheet/.partials/styles/component.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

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
