'use client';

import { PageComposedChartTocConstants } from '@/app/components/ComposedChart/constants/PageComposedChartToc.constant';
import PageComposedChartAnatomy from '@/app/components/ComposedChart/design/PageComposedChartAnatomy';
import PageComposedChartApi from '@/app/components/ComposedChart/design/PageComposedChartApi';
import PageComposedChartAreaWithLine from '@/app/components/ComposedChart/design/PageComposedChartAreaWithLine';
import PageComposedChartArticle from '@/app/components/ComposedChart/design/PageComposedChartArticle';
import PageComposedChartBarWithArea from '@/app/components/ComposedChart/design/PageComposedChartBarWithArea';
import PageComposedChartMain from '@/app/components/ComposedChart/design/PageComposedChartMain';
import PageComposedChartMultiType from '@/app/components/ComposedChart/design/PageComposedChartMultiType';
import PageComposedChartStackedBarWithLine from '@/app/components/ComposedChart/design/PageComposedChartStackedBarWithLine';
import PageComposedChartStyling from '@/app/components/ComposedChart/design/PageComposedChartStyling';
import PageComposedChartAccessibility from '@/app/components/ComposedChart/design/PageComposedChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageComposedChartContentProps = {
  mainDemoCode: string;
};

export default function PageComposedChartContent(props: PageComposedChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageComposedChartTocConstants}>
      <PageComposedChartArticle />
      <PageComposedChartMain code={props.mainDemoCode} />
      <PageComposedChartAnatomy />
      <PageComposedChartStackedBarWithLine />
      <PageComposedChartAreaWithLine />
      <PageComposedChartBarWithArea />
      <PageComposedChartMultiType />
      <PageComposedChartStyling />
      <PageComposedChartAccessibility />
      <PageComposedChartApi />
    </Content>
  );
}
