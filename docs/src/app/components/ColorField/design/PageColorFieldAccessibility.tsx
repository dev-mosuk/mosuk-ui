'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorFieldAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Укажите \`aria-label\` на \`ColorField\` или свяжите с \`Label\` (react-aria). Focus ring на группе при фокусе в input.

При ошибке валидации используйте \`FieldError\`; kit скрывает description slot при invalid на корне. Swatch в Prefix не заменяет accessible name поля.`}
      </Typography>
    </Section>
  );
}