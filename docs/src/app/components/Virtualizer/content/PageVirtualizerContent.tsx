'use client';

import { PageVirtualizerTocConstants } from '@/app/components/Virtualizer/constants/PageVirtualizerToc.constant';
import PageVirtualizerAnatomy from '@/app/components/Virtualizer/design/PageVirtualizerAnatomy';
import PageVirtualizerA11y from '@/app/components/Virtualizer/design/PageVirtualizerA11y';
import PageVirtualizerApi from '@/app/components/Virtualizer/design/PageVirtualizerApi';
import PageVirtualizerStyling from '@/app/components/Virtualizer/design/PageVirtualizerStyling';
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
      <PageVirtualizerStyling />
      <PageVirtualizerA11y />
      <PageVirtualizerApi />
    </Content>
  );
}
