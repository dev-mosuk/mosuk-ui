'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const iconBad = `export function Bad() {
  return (
    <Button size={8} variant="ghost" format="icon">
      <Settings strokeWidth={2} />
    </Button>
  );
}`;

const iconGood = `export function Good() {
  return (
    <Button
      size={8}
      variant="ghost"
      format="icon"
      aria-label="Настройки"
    >
      <Settings strokeWidth={2} />
    </Button>
  );
}`;

const disabledBad = `export function Bad() {
  return (
    <Button size={8} variant="primary" disabled>
      Сохранить
    </Button>
  );
}`;

const disabledGood = `export function Good() {
  return (
    <Button size={8} variant="primary" isDisabled>
      Сохранить
    </Button>
  );
}`;

export default function PageButtonA11y() {
  return (
    <Section className={classNames('flex flex-col gap-6')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Нативный `disabled` только у `as=&quot;button&quot;` через `isDisabled` / `isLoading`.
        Иконка без текста требует `aria-label`.
      </Typography>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Иконка без подписи</Typography>
        <Typography variant='tertiary' type='p3'>
          Bad
        </Typography>
        <Code language='tsx' code={iconBad} />
        <Typography variant='tertiary' type='p3'>
          Good
        </Typography>
        <Code language='tsx' code={iconGood} />
      </div>

      <div className={classNames('flex flex-col gap-3')}>
        <Typography type='h4'>Состояние disabled</Typography>
        <Typography variant='tertiary' type='p3'>
          Bad
        </Typography>
        <Code language='tsx' code={disabledBad} />
        <Typography variant='tertiary' type='p3'>
          Good
        </Typography>
        <Code language='tsx' code={disabledGood} />
      </div>
    </Section>
  );
}