'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSelectStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Поле — size и variant на Select.Open; список — ListBox variant и item size. В Select/styles только --anchor-width, --available-height, hover input tokens — не выдумывайте --select-*.
className на Open/popup — ширина и padding.`}
      </Typography>
    </Section>
  );
}