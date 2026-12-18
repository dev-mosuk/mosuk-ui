'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const bad = `export function Bad() {
  return (
    <section style={{ ['--segment-bg' as string]: 'black' }}>
      <Segment defaultValue="a">
        <Segment.Button value="a">A</Segment.Button>
        <Segment.Indicator />
      </Segment>
    </section>
  );
}`;

const good = `export function Good() {
  return (
    <Segment variant="primary" defaultValue="a">
      <Segment.Button value="a">A</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}`;

export default function PageSegmentStyling() {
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