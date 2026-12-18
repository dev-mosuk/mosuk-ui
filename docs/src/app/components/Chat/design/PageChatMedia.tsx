'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chat } from '@mosuk/ui/components/Chat';

export default function PageChatMedia() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='media' className='scroll-mt-14'>
        Media
      </Typography>

      <Demo>
        <PageChatMediaPreview />
        <PageChatMediaCode />
      </Demo>
    </Section>
  );
}

function PageChatMediaPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-72')}>
        <Chat.Viewport>
          <Chat.Viewport.Message side='start' time='10:01'>
            <Chat.Viewport.Message.Avatar fallback='ИВ' alt='Иван' />
            Привет! Вот файл и фото.
            <Chat.Viewport.Message.File name='spec.pdf' size={2048} />
            <Chat.Viewport.Message.Image
              src='/static/logo/icon-512x512.png'
              alt='Логотип'
            />
          </Chat.Viewport.Message>
        </Chat.Viewport>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatMediaCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Chat>
      <Chat.Viewport>
        <Chat.Viewport.Message side='start' time='10:01'>
          <Chat.Viewport.Message.Avatar fallback='ИВ' alt='Иван' />
          Привет! Вот файл и фото.
          <Chat.Viewport.Message.File name='spec.pdf' size={2048} />
          <Chat.Viewport.Message.Image
            src='/static/logo/icon-512x512.png'
            alt='Логотип'
          />
        </Chat.Viewport.Message>
      </Chat.Viewport>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
