'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSelectA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Свяжите Select.Input с label. ListBox.Item — id и textValue для typeahead. isDisabled на Select.
Анатомия Open → Input, Overview → Popup → ListBox обязательна.`}
      </Typography>
    </Section>
  );
}