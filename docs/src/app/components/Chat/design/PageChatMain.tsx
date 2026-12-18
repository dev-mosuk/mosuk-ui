'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Send } from 'lucide-react';
import { Chat } from '@mosuk/ui/components/Chat';
import { useState, type ComponentProps } from 'react';

type PageChatMainProps = {
  code: string;
};

export default function PageChatMain(props: PageChatMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Chat
      </Typography>

      <Demo>
        <PageChatMainPreview />
        <PageChatMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageChatMainPreview() {
  // 0. Состояние
  const [messages, setMessages] = useState([
    { side: 'start' as const, time: '10:01', text: 'Привет! Как дела с заказом?' },
    {
      side: 'end' as const,
      time: '10:02',
      text: 'Уже в доставке.',
      status: Chat.Viewport.Message.ENUMS.Status.Read,
    },
  ]);

  // 1. Обработчики
  const onSubmit: NonNullable<
    ComponentProps<typeof Chat.Composer>['onSubmit']
  > = (document) => {
    const text = document
      .filter((segment) => segment.type === 'text')
      .map((segment) => segment.text)
      .join('');

    if (!text.trim()) {
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        side: 'end' as const,
        time: 'сейчас',
        text,
        status: Chat.Viewport.Message.ENUMS.Status.Send,
      },
    ]);
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-96', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-80')}>
        <Chat.Viewport>
          <Chat.Viewport.Separator>Сегодня</Chat.Viewport.Separator>

          {messages.map((item, index) => (
            <Chat.Viewport.Message
              key={index}
              side={item.side}
              time={item.time}
              status={'status' in item ? item.status : null}
            >
              {item.text}
            </Chat.Viewport.Message>
          ))}
        </Chat.Viewport>

        <Chat.Composer onSubmit={onSubmit}>
          <Chat.Composer.Input placeholder='Сообщение' />
          <Chat.Composer.Submit aria-label='Отправить'>
            <Send strokeWidth={2} />
          </Chat.Composer.Submit>
        </Chat.Composer>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
