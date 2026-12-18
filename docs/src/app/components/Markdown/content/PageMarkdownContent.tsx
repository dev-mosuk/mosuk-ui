'use client';

import { PageMarkdownTocConstants } from '@/app/components/Markdown/constants/PageMarkdownToc.constant';
import PageMarkdownAnatomy from '@/app/components/Markdown/design/PageMarkdownAnatomy';
import PageMarkdownApi from '@/app/components/Markdown/design/PageMarkdownApi';
import PageMarkdownArticle from '@/app/components/Markdown/design/PageMarkdownArticle';
import PageMarkdownMain from '@/app/components/Markdown/design/PageMarkdownMain';
import PageMarkdownStreaming from '@/app/components/Markdown/design/PageMarkdownStreaming';
import { Content } from '@/shared/app/components/Content';

type PageMarkdownContentProps = {
  mainDemoCode: string;
};

export default function PageMarkdownContent(props: PageMarkdownContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageMarkdownTocConstants}>
      <PageMarkdownArticle />
      <PageMarkdownMain code={props.mainDemoCode} />
      <PageMarkdownAnatomy />
      <PageMarkdownStreaming />
      <PageMarkdownApi />
    </Content>
  );
}
