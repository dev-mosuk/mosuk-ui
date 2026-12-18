'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorAreaAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Плоскость наследует keyboard и pointer semantics react-aria ColorArea. Имя контрола задайте на \`ColorPicker\` или через \`aria-label\` у связанного триггера.

Thumb получает видимый focus ring при \`data-focus-visible\`. При \`isDisabled\` на area или picker взаимодействие отключено — не дублируйте блокировку только визуально.`}
      </Typography>
    </Section>
  );
}