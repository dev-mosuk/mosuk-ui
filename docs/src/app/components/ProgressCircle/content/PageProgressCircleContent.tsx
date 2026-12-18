'use client';

import { PageProgressCircleTocConstants } from '@/app/components/ProgressCircle/constants/PageProgressCircleToc.constant';
import PageProgressCircleAnatomy from '@/app/components/ProgressCircle/design/PageProgressCircleAnatomy';
import PageProgressCircleApi from '@/app/components/ProgressCircle/design/PageProgressCircleApi';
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
      <PageProgressCircleApi />
    </Content>
  );
}
