'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';

export default function PageSwitchStyling() {
  return (
    <Section className={classNames('flex flex-col gap-4')}>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Styling
      </Typography>
      <Typography type='p3' variant='tertiary'>
        {`Трек и thumb — variant и size на Switch. Токены --switch-track-off, --switch-track-on, --switch-thumb, --switch-border; size → --switch-size-prop.
Утилиты switch-size-*, switch-variant-*. Не задавайте --switch-track-on с родителя. className — layout (shrink-0). Подпись снаружи, не внутри Switch.`}
      </Typography>
    </Section>
  );
}