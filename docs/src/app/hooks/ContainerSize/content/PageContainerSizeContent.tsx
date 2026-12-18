'use client';

import { PageContainerSizeTocConstants } from '@/app/hooks/ContainerSize/constants/PageContainerSizeToc.constant';
import PageContainerSizeApi from '@/app/hooks/ContainerSize/design/PageContainerSizeApi';
import PageContainerSizeArticle from '@/app/hooks/ContainerSize/design/PageContainerSizeArticle';
import PageContainerSizeBreakpoints from '@/app/hooks/ContainerSize/design/PageContainerSizeBreakpoints';
import PageContainerSizeMain from '@/app/hooks/ContainerSize/design/PageContainerSizeMain';
import PageContainerSizeSetup from '@/app/hooks/ContainerSize/design/PageContainerSizeSetup';
import { Content } from '@/shared/app/components/Content';

type PageContainerSizeContentProps = {
  mainDemoCode: string;
};

export default function PageContainerSizeContent(props: PageContainerSizeContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageContainerSizeTocConstants}>
      <PageContainerSizeArticle />
      <PageContainerSizeMain code={props.mainDemoCode} />
      <PageContainerSizeSetup />
      <PageContainerSizeBreakpoints />
      <PageContainerSizeApi />
    </Content>
  );
}
