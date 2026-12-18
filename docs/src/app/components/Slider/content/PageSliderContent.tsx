'use client';

import { PageSliderTocConstants } from '@/app/components/Slider/constants/PageSliderToc.constant';
import PageSliderAnatomy from '@/app/components/Slider/design/PageSliderAnatomy';
import PageSliderA11y from '@/app/components/Slider/design/PageSliderA11y';
import PageSliderApi from '@/app/components/Slider/design/PageSliderApi';
import PageSliderStyling from '@/app/components/Slider/design/PageSliderStyling';
import PageSliderArticle from '@/app/components/Slider/design/PageSliderArticle';
import PageSliderControlled from '@/app/components/Slider/design/PageSliderControlled';
import PageSliderDisabled from '@/app/components/Slider/design/PageSliderDisabled';
import PageSliderMain from '@/app/components/Slider/design/PageSliderMain';
import PageSliderOrientation from '@/app/components/Slider/design/PageSliderOrientation';
import PageSliderRange from '@/app/components/Slider/design/PageSliderRange';
import PageSliderSize from '@/app/components/Slider/design/PageSliderSize';
import PageSliderStep from '@/app/components/Slider/design/PageSliderStep';
import PageSliderVariant from '@/app/components/Slider/design/PageSliderVariant';
import { Content } from '@/shared/app/components/Content';

type PageSliderContentProps = {
  mainDemoCode: string;
};

export default function PageSliderContent(props: PageSliderContentProps) {
  return (
    <Content toc={PageSliderTocConstants}>
      <PageSliderArticle />
      <PageSliderMain code={props.mainDemoCode} />
      <PageSliderAnatomy />
      <PageSliderVariant />
      <PageSliderSize />
      <PageSliderOrientation />
      <PageSliderStep />
      <PageSliderRange />
      <PageSliderControlled />
      <PageSliderDisabled />
      <PageSliderStyling />
      <PageSliderA11y />
      <PageSliderApi />
    </Content>
  );
}
