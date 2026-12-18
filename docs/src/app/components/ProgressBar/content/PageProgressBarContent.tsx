'use client';

import { PageProgressBarTocConstants } from '@/app/components/ProgressBar/constants/PageProgressBarToc.constant';
import PageProgressBarAnatomy from '@/app/components/ProgressBar/design/PageProgressBarAnatomy';
import PageProgressBarA11y from '@/app/components/ProgressBar/design/PageProgressBarA11y';
import PageProgressBarApi from '@/app/components/ProgressBar/design/PageProgressBarApi';
import PageProgressBarStyling from '@/app/components/ProgressBar/design/PageProgressBarStyling';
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
      <PageProgressBarStyling />
      <PageProgressBarA11y />
      <PageProgressBarApi />
    </Content>
  );
}
