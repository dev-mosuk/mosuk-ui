'use client';

import { PageChatTocConstants } from '@/app/components/Chat/constants/PageChatToc.constant';
import PageChatAnatomy from '@/app/components/Chat/design/PageChatAnatomy';
import PageChatApi from '@/app/components/Chat/design/PageChatApi';
import PageChatArticle from '@/app/components/Chat/design/PageChatArticle';
import PageChatComposer from '@/app/components/Chat/design/PageChatComposer';
import PageChatLoadMore from '@/app/components/Chat/design/PageChatLoadMore';
import PageChatAccessibility from '@/app/components/Chat/design/PageChatAccessibility';
import PageChatMain from '@/app/components/Chat/design/PageChatMain';
import PageChatStyling from '@/app/components/Chat/design/PageChatStyling';
import PageChatMedia from '@/app/components/Chat/design/PageChatMedia';
import PageChatSeparator from '@/app/components/Chat/design/PageChatSeparator';
import PageChatSide from '@/app/components/Chat/design/PageChatSide';
import PageChatStatus from '@/app/components/Chat/design/PageChatStatus';
import { Content } from '@/shared/app/components/Content';

type PageChatContentProps = {
  mainDemoCode: string;
};

export default function PageChatContent(props: PageChatContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageChatTocConstants}>
      <PageChatArticle />
      <PageChatMain code={props.mainDemoCode} />
      <PageChatAnatomy />
      <PageChatSide />
      <PageChatStatus />
      <PageChatMedia />
      <PageChatSeparator />
      <PageChatComposer />
      <PageChatLoadMore />
      <PageChatStyling />
      <PageChatAccessibility />
      <PageChatApi />
    </Content>
  );
}
