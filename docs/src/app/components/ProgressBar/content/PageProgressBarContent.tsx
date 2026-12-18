'use client';

import { PageProgressBarTocConstants } from '@/app/components/ProgressBar/constants/PageProgressBarToc.constant';
import PageProgressBarAnatomy from '@/app/components/ProgressBar/design/PageProgressBarAnatomy';
import PageProgressBarApi from '@/app/components/ProgressBar/design/PageProgressBarApi';
import PageProgressBarArticle from '@/app/components/ProgressBar/design/PageProgressBarArticle';
import PageProgressBarLoading from '@/app/components/ProgressBar/design/PageProgressBarLoading';
import PageProgressBarMain from '@/app/components/ProgressBar/design/PageProgressBarMain';
import PageProgressBarSize from '@/app/components/ProgressBar/design/PageProgressBarSize';
import PageProgressBarValue from '@/app/components/ProgressBar/design/PageProgressBarValue';
import PageProgressBarVariant from '@/app/components/ProgressBar/design/PageProgressBarVariant';
import { Content } from '@/shared/app/components/Content';

type PageProgressBarContentProps = {
  mainDemoCode: string;
};

export default function PageProgressBarContent(props: PageProgressBarContentProps) {
  return (
    <Content toc={PageProgressBarTocConstants}>
      <PageProgressBarArticle />
      <PageProgressBarMain code={props.mainDemoCode} />
      <PageProgressBarAnatomy />
      <PageProgressBarVariant />
      <PageProgressBarSize />
      <PageProgressBarLoading />
      <PageProgressBarValue />
      <PageProgressBarApi />
    </Content>
  );
}
