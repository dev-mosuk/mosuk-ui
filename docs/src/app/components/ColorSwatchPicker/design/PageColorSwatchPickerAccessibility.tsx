'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageColorSwatchPickerAccessibility() {
  return (
    <Section className={classNames('flex flex-col gap-3')}>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`\`aria-label\` на корне picker именует группу. Item — выбор варианта (RAC); keyboard между swatch. Indicator с \`aria-hidden\` — декоративная галочка, состояние на Item (\`data-selected\`).

Отключённые items: \`isDisabled\` → \`data-disabled\`.`}
      </Typography>
    </Section>
  );
}