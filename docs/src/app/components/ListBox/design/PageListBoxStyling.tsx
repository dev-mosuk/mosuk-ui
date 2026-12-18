'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageListBoxStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`ListBox variant; ListBox.Item size → --list-box-item-size-prop. Токены --list-box-item-bg*, --list-box-item-color* — модуль, не wrapper.
Утилиты list-box-variant-*, list-box-item-size-*.`}
      </Typography>
    </Section>
  );
}