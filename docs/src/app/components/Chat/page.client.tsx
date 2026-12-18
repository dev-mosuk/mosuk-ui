'use client';

import PageChatContent from '@/app/components/Chat/content/PageChatContent';
import classNames from 'classnames';

type PageChatClientProps = {
  mainDemoCode: string;
};

export default function PageChatClient(props: PageChatClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageChatContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
