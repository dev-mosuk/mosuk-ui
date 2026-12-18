'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageStepperStyling() {
  // 0. Рендер
  return (
    <Section className={classNames('flex flex-col', 'gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {"size, stroke, variant и orientation на Stepper. CSS-переменные --stepper-* задаёт kit на .stepper, не на родителе страницы."}
      </Typography>
      <Typography variant='tertiary' type='p3'>
        {`Подробности — overview.md § Styling.`}
      </Typography>
    </Section>
  );
}
