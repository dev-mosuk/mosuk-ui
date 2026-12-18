'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const bad = `export function Bad() {
  return (
    <div style={{ ['--toggle-indicator-bg' as string]: '#333' }}>
      <Toggle defaultValue="a">
        <Toggle.Button value="a">A</Toggle.Button>
        <Toggle.Indicator />
      </Toggle>
    </div>
  );
}`;

const good = `export function Good() {
  return (
    <Toggle variant="secondary" defaultValue="a">
      <Toggle.Button value="a">A</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}`;

export default function PageToggleStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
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