'use client';

import { PageTbankTerminalTocConstants } from '@/app/blocks/TBankTerminal/constants/PageTbankTerminalToc.constant';
import PageTbankTerminalApi from '@/app/blocks/TBankTerminal/design/PageTbankTerminalApi';
import PageTbankTerminalArticle from '@/app/blocks/TBankTerminal/design/PageTbankTerminalArticle';
import PageTbankTerminalMain from '@/app/blocks/TBankTerminal/design/PageTbankTerminalMain';
import PageTbankTerminalSetup from '@/app/blocks/TBankTerminal/design/PageTbankTerminalSetup';
import PageTbankTerminalSkeleton from '@/app/blocks/TBankTerminal/design/PageTbankTerminalSkeleton';
import { Content } from '@/shared/app/components/Content';

type PageTbankTerminalContentProps = {
  mainDemoCode: string;
};

export default function PageTbankTerminalContent(props: PageTbankTerminalContentProps) {
  return (
    <Content toc={PageTbankTerminalTocConstants}>
      <PageTbankTerminalArticle />
      <PageTbankTerminalMain code={props.mainDemoCode} />
      <PageTbankTerminalSetup />
      <PageTbankTerminalSkeleton />
      <PageTbankTerminalApi />
    </Content>
  );
}
