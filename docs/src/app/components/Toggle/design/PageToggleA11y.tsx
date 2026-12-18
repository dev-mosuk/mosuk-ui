'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const bad = `export function Bad() {
  return (
    <Toggle value={v} onChange={setV}>
      <button type="button" onClick={() => setV('x')}>
        X
      </button>
    </Toggle>
  );
}`;

const good = `export function Good() {
  return (
    <Toggle value={v} onChange={setV}>
      <Toggle.Button value="x">X</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}`;

export default function PageToggleA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography variant='tertiary' type='p3'>
        Пункты выбора — только `Toggle.Button` (Tabs). Indicator не в tab order.
      </Typography>
      <Typography variant='tertiary' type='p3'>
        Bad
      </Typography>
      <Code language='tsx' code={bad} />
      <Typography variant='tertiary' type='p3'>
        Good
      </Typography>
      <Code language='tsx' code={good} />
    </Section>
  );
}