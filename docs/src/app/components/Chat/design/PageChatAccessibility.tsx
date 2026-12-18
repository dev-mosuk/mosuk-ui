'use client';

import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChatAccessibility() {
  return (
    <Section>
      <Typography type='h4' id='accessibility' className='scroll-mt-14'>
        Доступность
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Composer.Input — placeholder или label. Submit, Stop и Tool.Trigger — текст или aria-label.
Раскрывающиеся Reasoning и Tool не должны терять keyboard focus management kit.
Viewport.ScrollButton помогает при длинной ленте; сохраняйте порядок сообщений в DOM.`}
      </Typography>
    </Section>
  );
}