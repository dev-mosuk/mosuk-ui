'use client';

import { PageVideoTocConstants } from '@/app/components/Video/constants/PageVideoToc.constant';
import PageVideoAnatomy from '@/app/components/Video/design/PageVideoAnatomy';
import PageVideoA11y from '@/app/components/Video/design/PageVideoA11y';
import PageVideoStyling from '@/app/components/Video/design/PageVideoStyling';
import PageVideoApi from '@/app/components/Video/design/PageVideoApi';
import PageVideoArticle from '@/app/components/Video/design/PageVideoArticle';
import PageVideoMain from '@/app/components/Video/design/PageVideoMain';
import PageVideoSkeleton from '@/app/components/Video/design/PageVideoSkeleton';
import { Content } from '@/shared/app/components/Content';

type PageVideoContentProps = {
  mainDemoCode: string;
};

export default function PageVideoContent(props: PageVideoContentProps) {
  return (
    <Content toc={PageVideoTocConstants}>
      <PageVideoArticle />
      <PageVideoMain code={props.mainDemoCode} />
      <PageVideoAnatomy />
      <PageVideoSkeleton />
      <PageVideoStyling />
      <PageVideoA11y />
      <PageVideoApi />
    </Content>
  );
}
