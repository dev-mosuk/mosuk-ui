'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageEmptyStyling() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col', 'gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {"variant/press на Empty; текст — Empty.Subject/Comment; кнопки — Empty.Button. --empty-icon внутри kit."}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {`Подробности — overview.md § Styling.`}
      </Typography>
    </Section>
  );
}
