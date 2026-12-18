'use client';

import classNames from 'classnames';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export type PageKitAccessibilitySectionProps = {
  id?: string;
  title?: string;
  bullets: string[];
};

export default function PageKitAccessibilitySection(
  props: PageKitAccessibilitySectionProps,
) {
  const id = props.id ?? 'accessibility';

  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id={id} className='scroll-mt-14'>
        {props.title ?? 'Accessibility'}
      </Typography>

      <ul className={classNames('list-disc pl-5 flex flex-col gap-2')}>
        {props.bullets.map((item, index) => (
          <li key={index}>
            <Typography type='p3' variant='tertiary' as='span'>
              {item}
            </Typography>
          </li>
        ))}
      </ul>
    </Section>
  );
}