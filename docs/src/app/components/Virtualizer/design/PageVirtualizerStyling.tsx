'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageVirtualizerStyling() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col', 'gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {"Стили viewport — на Table.Content (h-*, overflow). Virtualizer — RAC без mosuk CSS vars."}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {`Подробности — overview.md § Styling.`}
      </Typography>
    </Section>
  );
}
