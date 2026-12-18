'use client';

import { PageVirtualizerTocConstants } from '@/app/components/Virtualizer/constants/PageVirtualizerToc.constant';
import PageVirtualizerAnatomy from '@/app/components/Virtualizer/design/PageVirtualizerAnatomy';
import PageVirtualizerApi from '@/app/components/Virtualizer/design/PageVirtualizerApi';
import PageVirtualizerArticle from '@/app/components/Virtualizer/design/PageVirtualizerArticle';
import PageVirtualizerLayouts from '@/app/components/Virtualizer/design/PageVirtualizerLayouts';
import PageVirtualizerMain from '@/app/components/Virtualizer/design/PageVirtualizerMain';
import PageVirtualizerTable from '@/app/components/Virtualizer/design/PageVirtualizerTable';
import { Content } from '@/shared/app/components/Content';

type PageVirtualizerContentProps = {
  mainDemoCode: string;
};

export default function PageVirtualizerContent(props: PageVirtualizerContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageVirtualizerTocConstants}>
      <PageVirtualizerArticle />
      <PageVirtualizerMain code={props.mainDemoCode} />
      <PageVirtualizerAnatomy />
      <PageVirtualizerLayouts />
      <PageVirtualizerTable />
      <PageVirtualizerApi />
    </Content>
  );
}
