'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageMultiSelectStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`size на MultiSelect; variant/size на Open. Chips — MultiSelect.Chips.Chip (props Button), не кастомные div.
Popup CSS: --anchor-width, --available-height. className — ширина Open и раскладка chips.`}
      </Typography>
    </Section>
  );
}