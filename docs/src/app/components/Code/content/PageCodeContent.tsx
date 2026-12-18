'use client';

import { PageCodeTocConstants } from '@/app/components/Code/constants/PageCodeToc.constant';
import PageCodeAnatomy from '@/app/components/Code/design/PageCodeAnatomy';
import PageCodeA11y from '@/app/components/Code/design/PageCodeA11y';
import PageCodeStyling from '@/app/components/Code/design/PageCodeStyling';
import PageCodeApi from '@/app/components/Code/design/PageCodeApi';
import PageCodeArticle from '@/app/components/Code/design/PageCodeArticle';
import PageCodeLanguage from '@/app/components/Code/design/PageCodeLanguage';
import PageCodeLineNumbers from '@/app/components/Code/design/PageCodeLineNumbers';
import PageCodeMain from '@/app/components/Code/design/PageCodeMain';
import PageCodeWrap from '@/app/components/Code/design/PageCodeWrap';
import { Content } from '@/shared/app/components/Content';

type PageCodeContentProps = {
  mainDemoCode: string;
};

export default function PageCodeContent(props: PageCodeContentProps) {
  return (
    <Content toc={PageCodeTocConstants}>
      <PageCodeArticle />
      <PageCodeMain code={props.mainDemoCode} />
      <PageCodeAnatomy />
      <PageCodeLanguage />
      <PageCodeLineNumbers />
      <PageCodeWrap />
      <PageCodeStyling />
      <PageCodeA11y />
      <PageCodeApi />
    </Content>
  );
}
