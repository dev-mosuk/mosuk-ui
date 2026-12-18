'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Chat } from '@mosuk/ui/components/Chat';
import { useState } from 'react';

export default function PageChatLoadMore() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='load-more' className='scroll-mt-14'>
        Load more
      </Typography>

      <Demo>
        <PageChatLoadMorePreview />
        <PageChatLoadMoreCode />
      </Demo>
    </Section>
  );
}

function PageChatLoadMorePreview() {
  // 0. Состояние
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    'Сообщение 3',
    'Сообщение 4',
    'Сообщение 5',
  ]);

  // 1. Обработчики
  const onLoadMore = () => {
    if (isLoading || page >= 2) return;

    setIsLoading(true);
    window.setTimeout(() => {
      const nextPage = page + 1;
      setMessages((prev) => [
        `Старое ${nextPage * 2 - 1}`,
        `Старое ${nextPage * 2}`,
        ...prev,
      ]);
      setPage(nextPage);
      setIsLoading(false);
    }, 600);
  };

  // 2. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80', 'p-4')}
    >
      <Chat className={classNames('w-full', 'max-w-sm', 'h-72')}>
        <Chat.Viewport
          hasMore={page < 2}
          isLoading={isLoading}
          onLoadMore={onLoadMore}
        >
          {messages.map((message, index) => (
            <Chat.Viewport.Message
              key={index}
              side={index % 2 === 0 ? 'start' : 'end'}
              time='10:00'
            >
              {message}
            </Chat.Viewport.Message>
          ))}
        </Chat.Viewport>
      </Chat>
    </Demo.Preview>
  );
}

function PageChatLoadMoreCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const onLoadMore = () => {
    setIsLoading(true);
    // prepend older messages, then:
    setIsLoading(false);
    setHasMore(false);
  };

  return (
    <Chat>
      <Chat.Viewport
        hasMore={hasMore}
        isLoading={isLoading}
        onLoadMore={onLoadMore}
      >
        {/* messages */}
      </Chat.Viewport>
    </Chat>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
