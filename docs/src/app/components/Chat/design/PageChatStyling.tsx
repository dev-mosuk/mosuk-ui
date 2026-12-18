'use client';

import { Code } from '@mosuk/ui/components/Code';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageChatStyling() {
  const vars = `--chat-surface
--chat-surface-drag
--chat-surface-border
--chat-surface-shadow
--chat-color
--chat-muted
--chat-placeholder
--chat-chip-bg
--chat-chip-border
--chat-composer-chip-bg
--chat-composer-chip-color
--chat-composer-editor-max-height
--chat-composer-offset
--chat-composer-toolbar-size
--chat-avatar-bg
--chat-avatar-border
--chat-avatar-color
--chat-status-send
--chat-status-read
--chat-file-meta
--chat-tool-shell
--chat-tool-body`;

  return (
    <Section>
      <Typography type='h4' id='styling' className='scroll-mt-14'>
        Стилизация
      </Typography>

      <Typography variant='tertiary' type='p3'>
        {`Корень: mosuk-chat и group/chat. Токены переопределяются на host или у предка с data-theme.
Message — variant и side; Tool — state. Composer задаёт --chat-composer-offset и toolbar-size.`}
      </Typography>

      <Code language='text' code={vars} />
    </Section>
  );
}