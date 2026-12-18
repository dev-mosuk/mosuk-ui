'use client';

import { PageColorSliderTocConstants } from '@/app/components/ColorSlider/constants/PageColorSliderToc.constant';
import PageColorSliderAccessibility from '@/app/components/ColorSlider/design/PageColorSliderAccessibility';
import PageColorSliderAnatomy from '@/app/components/ColorSlider/design/PageColorSliderAnatomy';
import PageColorSliderApi from '@/app/components/ColorSlider/design/PageColorSliderApi';
import PageColorSliderArticle from '@/app/components/ColorSlider/design/PageColorSliderArticle';
import PageColorSliderChannel from '@/app/components/ColorSlider/design/PageColorSliderChannel';
import PageColorSliderMain from '@/app/components/ColorSlider/design/PageColorSliderMain';
import PageColorSliderStyling from '@/app/components/ColorSlider/design/PageColorSliderStyling';
import { Content } from '@/shared/app/components/Content';

type PageColorSliderContentProps = {
  mainDemoCode: string;
};

export default function PageColorSliderContent(props: PageColorSliderContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageColorSliderTocConstants}>
      <PageColorSliderArticle />
      <PageColorSliderMain code={props.mainDemoCode} />
      <PageColorSliderAnatomy />
      <PageColorSliderChannel />
      <PageColorSliderStyling />
      <PageColorSliderAccessibility />
      <PageColorSliderApi />
    </Content>
  );
}