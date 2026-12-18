'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSwitchA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`label + htmlFor + id на Switch. isInvalid → aria-invalid. Один Switch на одну настройку.
Состояние — isSelected / onChange, не DOM checked. Иконки внутри Switch.Thumb по дизайну, не вместо Thumb.`}
      </Typography>
    </Section>
  );
}