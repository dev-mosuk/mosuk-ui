'use client';

import { PageAreaChartTocConstants } from '@/app/components/AreaChart/constants/PageAreaChartToc.constant';
import PageAreaChartAnatomy from '@/app/components/AreaChart/design/PageAreaChartAnatomy';
import PageAreaChartApi from '@/app/components/AreaChart/design/PageAreaChartApi';
import PageAreaChartArticle from '@/app/components/AreaChart/design/PageAreaChartArticle';
import PageAreaChartCustomTooltip from '@/app/components/AreaChart/design/PageAreaChartCustomTooltip';
import PageAreaChartKpi from '@/app/components/AreaChart/design/PageAreaChartKpi';
import PageAreaChartMain from '@/app/components/AreaChart/design/PageAreaChartMain';
import PageAreaChartMultiArea from '@/app/components/AreaChart/design/PageAreaChartMultiArea';
import PageAreaChartSparkline from '@/app/components/AreaChart/design/PageAreaChartSparkline';
import PageAreaChartStacked from '@/app/components/AreaChart/design/PageAreaChartStacked';
import PageAreaChartStyling from '@/app/components/AreaChart/design/PageAreaChartStyling';
import PageAreaChartAccessibility from '@/app/components/AreaChart/design/PageAreaChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageAreaChartContentProps = {
  mainDemoCode: string;
};

export default function PageAreaChartContent(props: PageAreaChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageAreaChartTocConstants}>
      <PageAreaChartArticle />
      <PageAreaChartMain code={props.mainDemoCode} />
      <PageAreaChartAnatomy />
      <PageAreaChartMultiArea />
      <PageAreaChartStacked />
      <PageAreaChartSparkline />
      <PageAreaChartKpi />
      <PageAreaChartCustomTooltip />
      <PageAreaChartStyling />
      <PageAreaChartAccessibility />
      <PageAreaChartApi />
    </Content>
  );
}
