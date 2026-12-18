'use client';

import { PageProgressCircleTocConstants } from '@/app/components/ProgressCircle/constants/PageProgressCircleToc.constant';
import PageProgressCircleAnatomy from '@/app/components/ProgressCircle/design/PageProgressCircleAnatomy';
import PageProgressCircleA11y from '@/app/components/ProgressCircle/design/PageProgressCircleA11y';
import PageProgressCircleApi from '@/app/components/ProgressCircle/design/PageProgressCircleApi';
import PageProgressCircleStyling from '@/app/components/ProgressCircle/design/PageProgressCircleStyling';
import PageProgressCircleArticle from '@/app/components/ProgressCircle/design/PageProgressCircleArticle';
import PageProgressCircleLoading from '@/app/components/ProgressCircle/design/PageProgressCircleLoading';
import PageProgressCircleMain from '@/app/components/ProgressCircle/design/PageProgressCircleMain';
import PageProgressCircleSize from '@/app/components/ProgressCircle/design/PageProgressCircleSize';
import PageProgressCircleStroke from '@/app/components/ProgressCircle/design/PageProgressCircleStroke';
import PageProgressCircleValue from '@/app/components/ProgressCircle/design/PageProgressCircleValue';
import PageProgressCircleVariant from '@/app/components/ProgressCircle/design/PageProgressCircleVariant';
import { Content } from '@/shared/app/components/Content';

type PageProgressCircleContentProps = {
  mainDemoCode: string;
};

export default function PageProgressCircleContent(props: PageProgressCircleContentProps) {
  return (
    <Content toc={PageProgressCircleTocConstants}>
      <PageProgressCircleArticle />
      <PageProgressCircleMain code={props.mainDemoCode} />
      <PageProgressCircleAnatomy />
      <PageProgressCircleVariant />
      <PageProgressCircleSize />
      <PageProgressCircleStroke />
      <PageProgressCircleLoading />
      <PageProgressCircleValue />
      <PageProgressCircleStyling />
      <PageProgressCircleA11y />
      <PageProgressCircleApi />
    </Content>
  );
}
