'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageTimePickerA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`aria-label или aria-labelledby на TimePicker. isInvalid для ошибки формы.
Значение Time из @internationalized/date, не строка в onChange.`}
      </Typography>
    </Section>
  );
}