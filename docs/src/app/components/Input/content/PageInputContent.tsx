'use client';

import { PageInputTocConstants } from '@/app/components/Input/constants/PageInputToc.constant';
import PageInputAnatomy from '@/app/components/Input/design/PageInputAnatomy';
import PageInputAnimation from '@/app/components/Input/design/PageInputAnimation';
import PageInputApi from '@/app/components/Input/design/PageInputApi';
import PageInputArticle from '@/app/components/Input/design/PageInputArticle';
import PageInputAs from '@/app/components/Input/design/PageInputAs';
import PageInputDisabled from '@/app/components/Input/design/PageInputDisabled';
import PageInputMain from '@/app/components/Input/design/PageInputMain';
import PageInputPress from '@/app/components/Input/design/PageInputPress';
import PageInputSize from '@/app/components/Input/design/PageInputSize';
import PageInputType from '@/app/components/Input/design/PageInputType';
import PageInputVariant from '@/app/components/Input/design/PageInputVariant';
import PageInputStyling from '@/app/components/Input/design/PageInputStyling';
import PageInputA11y from '@/app/components/Input/design/PageInputA11y';
import { Content } from '@/shared/app/components/Content';

type PageInputContentProps = {
  mainDemoCode: string;
};

export default function PageInputContent(props: PageInputContentProps) {
  return (
    <Content toc={PageInputTocConstants}>
      <PageInputArticle />
      <PageInputMain code={props.mainDemoCode} />
      <PageInputAnatomy />
      <PageInputVariant />
      <PageInputSize />
      <PageInputType />
      <PageInputPress />
      <PageInputAnimation />
      <PageInputDisabled />
      <PageInputAs />
      <PageInputStyling />

      <PageInputA11y />

      <PageInputApi />
    </Content>
  );
}
