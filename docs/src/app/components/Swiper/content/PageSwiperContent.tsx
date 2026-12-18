'use client';

import { PageSwiperTocConstants } from '@/app/components/Swiper/constants/PageSwiperToc.constant';
import PageSwiperAnatomy from '@/app/components/Swiper/design/PageSwiperAnatomy';
import PageSwiperA11y from '@/app/components/Swiper/design/PageSwiperA11y';
import PageSwiperStyling from '@/app/components/Swiper/design/PageSwiperStyling';
import PageSwiperApi from '@/app/components/Swiper/design/PageSwiperApi';
import PageSwiperArticle from '@/app/components/Swiper/design/PageSwiperArticle';
import PageSwiperControls from '@/app/components/Swiper/design/PageSwiperControls';
import PageSwiperMain from '@/app/components/Swiper/design/PageSwiperMain';
import PageSwiperOverflow from '@/app/components/Swiper/design/PageSwiperOverflow';
import { Content } from '@/shared/app/components/Content';

type PageSwiperContentProps = {
  mainDemoCode: string;
};

export default function PageSwiperContent(props: PageSwiperContentProps) {
  return (
    <Content toc={PageSwiperTocConstants}>
      <PageSwiperArticle />
      <PageSwiperMain code={props.mainDemoCode} />
      <PageSwiperAnatomy />
      <PageSwiperControls />
      <PageSwiperOverflow />
      <PageSwiperStyling />
      <PageSwiperA11y />
      <PageSwiperApi />
    </Content>
  );
}
