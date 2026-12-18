'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
import { useState } from 'react';

export default function PageHeroSheetControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageHeroSheetControlledPreview />
        <PageHeroSheetControlledCode />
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

function PageHeroSheetControlledPreview() {
  // 0. Состояние
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col', 'gap-3', 'w-full')}>
      <button type='button' onClick={() => setIsOpen((value) => !value)}>
        isOpen: {String(isOpen)} / progress: {progress.toFixed(2)}
      </button>
      <SheetFrame
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        onProgressChange={setProgress}
      />
    </Demo.Preview>
  );
}

function PageHeroSheetControlledCode() {
  // 0. Данные
  const code = `import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
import { useState } from 'react';

export function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <HeroSheet isOpen={isOpen} onOpenChange={setIsOpen}>
      <HeroSheet.Hero />
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet>
        <HeroSheet.Sheet.Handle />
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
