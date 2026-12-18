'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const badDisabled = `export function Bad() {
  return (
    <Action disabled onClick={fn}>
      Клик
    </Action>
  );
}`;

const goodDisabled = `export function Good() {
  return (
    <Action isDisabled onClick={fn}>
      Клик
    </Action>
  );
}`;

export default function PageActionA11y() {
  return (
    <Section className={classNames('flex flex-col gap-6')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Публичный флаг — `isDisabled`. Для `as=&quot;button&quot;` kit ставит нативный `disabled`.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Bad
      </Typography>
      <Code language='tsx' code={badDisabled} />
      <Typography variant='tertiary' type='p3'>
        Good
      </Typography>
      <Code language='tsx' code={goodDisabled} />
    </Section>
  );
}