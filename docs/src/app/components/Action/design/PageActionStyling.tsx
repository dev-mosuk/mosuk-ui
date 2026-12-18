'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const badParent = `export function Bad() {
  return (
    <div style={{ ['--action-press' as string]: '#f00' }}>
      <Action press="ripple">Контент</Action>
    </div>
  );
}`;

const goodHost = `export function Good() {
  return (
    <Action press="ripple" className="action-fill-zinc-100 rounded-lg p-3">
      Контент
    </Action>
  );
}`;

export default function PageActionStyling() {
  return (
    <Section className={classNames('flex flex-col gap-6')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>

      <Typography variant='tertiary' type='p3'>
        `press` / `animation` на `Action`. Токен `--action-press` задаёт kit в CSS фичи, не родитель.
      </Typography>

      <Typography variant='tertiary' type='p3'>
        Bad
      </Typography>
      <Code language='tsx' code={badParent} />
      <Typography variant='tertiary' type='p3'>
        Good
      </Typography>
      <Code language='tsx' code={goodHost} />
    </Section>
  );
}