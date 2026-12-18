'use client';

import { PageTbankTocConstants } from '@/app/providers/Tbank/constants/PageTbankToc.constant';
import PageTbankApi from '@/app/providers/Tbank/design/PageTbankApi';
import PageTbankArticle from '@/app/providers/Tbank/design/PageTbankArticle';
import PageTbankMain from '@/app/providers/Tbank/design/PageTbankMain';
import PageTbankSetup from '@/app/providers/Tbank/design/PageTbankSetup';
import { Content } from '@/shared/app/components/Content';

type PageTbankContentProps = {
  mainDemoCode: string;
};

export default function PageTbankContent(props: PageTbankContentProps) {
  return (
    <Content toc={PageTbankTocConstants}>
      <PageTbankArticle />
      <PageTbankMain code={props.mainDemoCode} />
      <PageTbankSetup />
      <PageTbankApi />
    </Content>
  );
}
