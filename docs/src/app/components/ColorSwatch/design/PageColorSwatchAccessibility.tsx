'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSwatchAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Декоративный swatch рядом с текстом hex можно скрыть от AT (\`aria-hidden\`), если значение озвучивается полем. В триггере без текста именуйте \`ColorPicker.Trigger\` через \`aria-label\`.

Шахматный фон прозрачности встроен в kit — не убирайте его, меняя только заливку снаружи.`}
      </Typography>
    </Section>
  );
}