'use client';

import { PageSliderCellTocConstants } from '@/app/components/SliderCell/constants/PageSliderCellToc.constant';
import PageSliderCellAnatomy from '@/app/components/SliderCell/design/PageSliderCellAnatomy';
import PageSliderCellA11y from '@/app/components/SliderCell/design/PageSliderCellA11y';
import PageSliderCellApi from '@/app/components/SliderCell/design/PageSliderCellApi';
import PageSliderCellStyling from '@/app/components/SliderCell/design/PageSliderCellStyling';
import PageSliderCellArticle from '@/app/components/SliderCell/design/PageSliderCellArticle';
import PageSliderCellControlled from '@/app/components/SliderCell/design/PageSliderCellControlled';
import PageSliderCellDisabled from '@/app/components/SliderCell/design/PageSliderCellDisabled';
import PageSliderCellGroup from '@/app/components/SliderCell/design/PageSliderCellGroup';
import PageSliderCellMain from '@/app/components/SliderCell/design/PageSliderCellMain';
import PageSliderCellSize from '@/app/components/SliderCell/design/PageSliderCellSize';
import PageSliderCellStep from '@/app/components/SliderCell/design/PageSliderCellStep';
import PageSliderCellVariant from '@/app/components/SliderCell/design/PageSliderCellVariant';
import { Content } from '@/shared/app/components/Content';

type PageSliderCellContentProps = {
  mainDemoCode: string;
};

export default function PageSliderCellContent(props: PageSliderCellContentProps) {
  return (
    <Content toc={PageSliderCellTocConstants}>
      <PageSliderCellArticle />
      <PageSliderCellMain code={props.mainDemoCode} />
      <PageSliderCellAnatomy />
      <PageSliderCellVariant />
      <PageSliderCellSize />
      <PageSliderCellStep />
      <PageSliderCellControlled />
      <PageSliderCellDisabled />
      <PageSliderCellGroup />
      <PageSliderCellStyling />
      <PageSliderCellA11y />
      <PageSliderCellApi />
    </Content>
  );
}
