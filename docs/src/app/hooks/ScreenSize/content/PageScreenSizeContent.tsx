'use client';

import { PageScreenSizeTocConstants } from '@/app/hooks/ScreenSize/constants/PageScreenSizeToc.constant';
import PageScreenSizeApi from '@/app/hooks/ScreenSize/design/PageScreenSizeApi';
import PageScreenSizeArticle from '@/app/hooks/ScreenSize/design/PageScreenSizeArticle';
import PageScreenSizeBreakpoints from '@/app/hooks/ScreenSize/design/PageScreenSizeBreakpoints';
import PageScreenSizeMain from '@/app/hooks/ScreenSize/design/PageScreenSizeMain';
import PageScreenSizeSetup from '@/app/hooks/ScreenSize/design/PageScreenSizeSetup';
import { Content } from '@/shared/app/components/Content';

type PageScreenSizeContentProps = {
  mainDemoCode: string;
};

export default function PageScreenSizeContent(props: PageScreenSizeContentProps) {
  return (
    <Content toc={PageScreenSizeTocConstants}>
      <PageScreenSizeArticle />
      <PageScreenSizeMain code={props.mainDemoCode} />
      <PageScreenSizeSetup />
      <PageScreenSizeBreakpoints />
      <PageScreenSizeApi />
    </Content>
  );
}
