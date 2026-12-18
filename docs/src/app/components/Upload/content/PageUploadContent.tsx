'use client';

import { PageUploadTocConstants } from '@/app/components/Upload/constants/PageUploadToc.constant';
import PageUploadAccept from '@/app/components/Upload/design/PageUploadAccept';
import PageUploadAnatomy from '@/app/components/Upload/design/PageUploadAnatomy';
import PageUploadApi from '@/app/components/Upload/design/PageUploadApi';
import PageUploadArticle from '@/app/components/Upload/design/PageUploadArticle';
import PageUploadDisabled from '@/app/components/Upload/design/PageUploadDisabled';
import PageUploadMain from '@/app/components/Upload/design/PageUploadMain';
import PageUploadMultiple from '@/app/components/Upload/design/PageUploadMultiple';
import PageUploadStyling from '@/app/components/Upload/design/PageUploadStyling';
import PageUploadA11y from '@/app/components/Upload/design/PageUploadA11y';
import { Content } from '@/shared/app/components/Content';

type PageUploadContentProps = {
  mainDemoCode: string;
};

export default function PageUploadContent(props: PageUploadContentProps) {
  return (
    <Content toc={PageUploadTocConstants}>
      <PageUploadArticle />
      <PageUploadMain code={props.mainDemoCode} />
      <PageUploadAnatomy />
      <PageUploadMultiple />
      <PageUploadAccept />
      <PageUploadDisabled />
      <PageUploadStyling />

      <PageUploadA11y />

      <PageUploadApi />
    </Content>
  );
}
