'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const badCssVars = `export function Bad() {
  return (
    <div style={{ ['--button-bg' as string]: 'red' }}>
      <Button size={8} variant="primary">
        Опасная кастомизация
      </Button>
    </div>
  );
}`;

const goodVariant = `export function Good() {
  return (
    <Button size={8} variant="primary" press="scale">
      Сохранить
    </Button>
  );
}`;

const badTypography = `export function Bad() {
  return (
    <Button size={8} variant="ghost" className="text-zinc-400">
      <Plus strokeWidth={2} className="shrink-0 size-4" />
      <Typography type="p4">Подпись</Typography>
    </Button>
  );
}`;

const goodChildren = `export function Good() {
  return (
    <Button size={8} variant="ghost" onClick={onAdd}>
      <Plus strokeWidth={2} />
      Подпись
    </Button>
  );
}`;

export default function PageButtonStyling() {
  return (
    <Section className={classNames('flex flex-col gap-6')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Оформление через props `variant`, `size`, `format`. CSS-переменные `--button-*`
        задаёт kit в `styles.module.css`, не родительская обёртка.
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>CSS variables на обёртке</Typography>
        <Typography variant='tertiary' type='p3'>
          Bad
        </Typography>
        <Code language='tsx' code={badCssVars} />
        <Typography variant='tertiary' type='p3'>
          Good
        </Typography>
        <Code language='tsx' code={goodVariant} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Подпись и иконка</Typography>
        <Typography variant='tertiary' type='p3'>
          Bad
        </Typography>
        <Code language='tsx' code={badTypography} />
        <Typography variant='tertiary' type='p3'>
          Good
        </Typography>
        <Code language='tsx' code={goodChildren} />
      </div>
    </Section>
  );
}