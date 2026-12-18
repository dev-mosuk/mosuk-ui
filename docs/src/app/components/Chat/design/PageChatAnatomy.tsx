import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { Code } from '@/shared/app/components/Code';
import { Chat } from '@mosuk/ui/components/Chat';

export default function PageChatAnatomy() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='anatomy' className='scroll-mt-14'>
        Anatomy
      </Typography>

      <PageChatAnatomyCode />
    </Section>
  );
}

function PageChatAnatomyCode() {
  // 0. Данные
  const code = `
<Chat>
  <Chat.Viewport>
    <Chat.Viewport.Separator />
    <Chat.Viewport.Message>
      <Chat.Viewport.Message.Avatar />
      <Chat.Viewport.Message.Image />
      <Chat.Viewport.Message.File />
    </Chat.Viewport.Message>
  </Chat.Viewport>
  <Chat.Composer>
    <Chat.Composer.Icon />
    <Chat.Composer.Textarea />
  </Chat.Composer>
</Chat>`;

  // 1. Рендер
  return <Code language='tsx' code={code} />;
}
