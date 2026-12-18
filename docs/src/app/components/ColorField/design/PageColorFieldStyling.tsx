'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorFieldStyling() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`isFullWidth\` на \`ColorField\` и \`ColorField.Group\` → \`data-full-width='true'\`. Вариант группы: \`variant='primary' | 'secondary'\` (\`data-variant\`).

Собственных runtime CSS vars у ColorField нет; оформление через токены темы в module CSS. Prefix/Suffix: \`data-slot='color-field-group-prefix|suffix'\` для отступов input. Invalid/focus: \`data-invalid\`, \`data-focus-within\` на Group — не перекрашивайте border утилитами вместо \`variant\`.`}
      </Typography>
    </Section>
  );
}