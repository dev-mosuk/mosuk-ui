'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageCheckboxStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Вид — props size, variant, animation, isInvalid. Утилиты checkbox-size-*, checkbox-variant-*, checkbox-animation-*.
CSS-токены --checkbox-* задаёт модуль; prop size выставляет --checkbox-size-prop. Не переопределяйте --checkbox-bg и родственные на wrapper.
className — только layout (shrink-0, отступы в label).`}
      </Typography>
    </Section>
  );
}