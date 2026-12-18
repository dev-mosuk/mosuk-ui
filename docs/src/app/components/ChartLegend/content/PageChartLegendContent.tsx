'use client';

import { PageChartLegendTocConstants } from '@/app/components/ChartLegend/constants/PageChartLegendToc.constant';
import PageChartLegendAnatomy from '@/app/components/ChartLegend/design/PageChartLegendAnatomy';
import PageChartLegendApi from '@/app/components/ChartLegend/design/PageChartLegendApi';
import PageChartLegendArticle from '@/app/components/ChartLegend/design/PageChartLegendArticle';
import PageChartLegendIndicator from '@/app/components/ChartLegend/design/PageChartLegendIndicator';
import PageChartLegendMain from '@/app/components/ChartLegend/design/PageChartLegendMain';
import PageChartLegendTone from '@/app/components/ChartLegend/design/PageChartLegendTone';
import { Content } from '@/shared/app/components/Content';

type PageChartLegendContentProps = {
  mainDemoCode: string;
};

export default function PageChartLegendContent(props: PageChartLegendContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageChartLegendTocConstants}>
      <PageChartLegendArticle />
      <PageChartLegendMain code={props.mainDemoCode} />
      <PageChartLegendAnatomy />
      <PageChartLegendIndicator />
      <PageChartLegendTone />
      <PageChartLegendApi />
    </Content>
  );
}
