'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageCalendarStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`variant на Calendar; утилита calendar-variant-* → --calendar-variant. Токены --calendar-selected-bg, --calendar-today-bg и др. — модуль.
Не переопределяйте --calendar-* на parent. Ячейки только через Calendar.Cell.`}
      </Typography>
    </Section>
  );
}