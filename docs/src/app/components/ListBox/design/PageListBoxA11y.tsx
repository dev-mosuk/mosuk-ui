'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageListBoxA11y() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='a11y' className='scroll-mt-14'>
        Accessibility
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`textValue на Item для typeahead и a11y. Клавиатура встроена. isDisabled на item. empty для пустого списка.`}
      </Typography>
    </Section>
  );
}