'use client';

import { Code } from '@/shared/app/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

const good = `export function Good() {
  return (
    <Segment defaultValue="a" activateOnFocus loopFocus>
      <Segment.Button value="a">A</Segment.Button>
      <Segment.Button value="b">B</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}`;

export default function PageSegmentA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography variant='tertiary' type='p3'>
        Keyboard/roving focus — Base UI Tabs. `activateOnFocus` и `loopFocus` на корне.
      </Typography>
      <Code language='tsx' code={good} />
    </Section>
  );
}