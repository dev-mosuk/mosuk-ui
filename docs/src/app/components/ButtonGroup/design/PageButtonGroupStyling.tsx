'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const bad = `export function Bad() {
  return (
    <div style={{ ['--button-group-bg' as string]: '#eee' }}>
      <ButtonGroup variant="primary" size={8}>
        <Button>A</Button>
      </ButtonGroup>
    </div>
  );
}`;

const good = `export function Good() {
  return (
    <ButtonGroup isDetached variant="secondary" size={8}>
      <Button>A</Button>
    </ButtonGroup>
  );
}`;

export default function PageButtonGroupStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Code language='tsx' code={bad} />
      <Typography variant='tertiary' type='p3'>
        Good
      </Typography>
      <Code language='tsx' code={good} />
    </Section>
  );
}