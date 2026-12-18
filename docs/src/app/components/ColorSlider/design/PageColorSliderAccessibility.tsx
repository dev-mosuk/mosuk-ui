'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSliderAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Слайдер — роль и keyboard react-aria ColorSlider. Thumb: \`data-focus-visible\` с outline. \`ColorSlider.Output\` показывает числовое значение канала; для SR достаточно semantics слайдера.

Добавьте label у picker или слайдера, если output не дублирует имя.`}
      </Typography>
    </Section>
  );
}