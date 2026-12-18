'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageCalendarA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Клавиатура RAC на сетке. NavButton slot previous/next. isDateUnavailable для недоступных дат.
Year picker через YearPickerTrigger и grid parts.`}
      </Typography>
    </Section>
  );
}