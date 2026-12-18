'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Send } from 'lucide-react';
import { Chat } from '@mosuk/ui/components/Chat';
import { useState, type ComponentProps } from 'react';

export default function PageChatComposer() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='composer' className='scroll-mt-14'>
        Composer
      </Typography>

      <Demo>
        <PageChatComposerPreview />
        <PageChatComposerCode />
      </Demo>
    </Section>
  );
}

function PageChatComposerPreview() {
  // 0. Состояние
  const [messages, setMessages] = useState<string[]>(['Напишите сообщение ниже']);

  // 1. Обработчики
  const onSubmit: NonNullable<ComponentProps<typeof Chat.Composer>['onSubmit']> = (
    document,
  ) => {
    const text = document
      .filter((segment) => segment.type === 'text')
      .map((segment) => segment.text)
      .join('');

    if (!text.trim()) {
      return;
    }

    setMessages((prev) => [...prev, text]);
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-72')}>
        <Chat.Viewport>
          {messages.map((message, index) => (
            <Chat.Viewport.Message
              key={index}
              side={index === 0 ? 'start' : 'end'}
              time='10:00'
            >
              {message}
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

function PageChatComposerCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState('');

  return (
    <Chat>
      <Chat.Viewport>{/* … */}</Chat.Viewport>
      <Chat.Composer
        value={value}
        onValueChange={setValue}
        onSubmit={() => setValue('')}
      >
        <Chat.Composer.Input placeholder='Сообщение' />
        <Chat.Composer.Submit aria-label='Отправить'>
          <Send strokeWidth={2} />
        </Chat.Composer.Submit>
      </Chat.Composer>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
