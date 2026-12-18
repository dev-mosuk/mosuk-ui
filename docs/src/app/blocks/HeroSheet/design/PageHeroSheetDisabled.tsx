'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';

export default function PageHeroSheetDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageHeroSheetDisabledPreview />
        <PageHeroSheetDisabledCode />
      </Demo>
    </Section>
  );
}

function SheetFrame(props: {
  direction?: 'bottom' | 'top' | 'left' | 'right';
  variant?: 'primary' | 'secondary' | 'tertiary';
  mode?: 'default' | 'free';
  isDisabled?: boolean;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onProgressChange?: (progress: number) => void;
}) {
  return (
    <HeroSheet
      direction={props.direction ?? 'bottom'}
      variant={props.variant ?? 'primary'}
      mode={props.mode ?? 'default'}
      isDisabled={props.isDisabled}
      isOpen={props.isOpen}
      onOpenChange={props.onOpenChange}
      onProgressChange={props.onProgressChange}
      className={classNames('w-full', 'overflow-hidden', 'rounded-xl')}
    >
      <HeroSheet.Hero className={classNames('flex items-end', 'h-28', 'p-4')}>
        <span>Hero</span>
      </HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet className={classNames('min-h-36', 'p-4')}>
        <HeroSheet.Sheet.Handle />
        <span>Sheet</span>
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}

function PageHeroSheetDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('w-full')}>
      <SheetFrame isDisabled />
    </Demo.Preview>
  );
}

function PageHeroSheetDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return <HeroSheet isDisabled />;
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
