'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageTimePickerStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Публичного size нет; --time-picker-size-prop в модуле. isInvalid меняет --time-picker-bg и placeholder tokens.
--time-picker-option-bg* в списке. className — ширина; без parent --time-picker-bg.`}
      </Typography>
    </Section>
  );
}