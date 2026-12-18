'use client';

import { PageBarChartTocConstants } from '@/app/components/BarChart/constants/PageBarChartToc.constant';
import PageBarChartAnatomy from '@/app/components/BarChart/design/PageBarChartAnatomy';
import PageBarChartApi from '@/app/components/BarChart/design/PageBarChartApi';
import PageBarChartArticle from '@/app/components/BarChart/design/PageBarChartArticle';
import PageBarChartComparison from '@/app/components/BarChart/design/PageBarChartComparison';
import PageBarChartCustomTooltip from '@/app/components/BarChart/design/PageBarChartCustomTooltip';
import PageBarChartGrouped from '@/app/components/BarChart/design/PageBarChartGrouped';
import PageBarChartHorizontal from '@/app/components/BarChart/design/PageBarChartHorizontal';
import PageBarChartHorizontalStacked from '@/app/components/BarChart/design/PageBarChartHorizontalStacked';
import PageBarChartKpi from '@/app/components/BarChart/design/PageBarChartKpi';
import PageBarChartMain from '@/app/components/BarChart/design/PageBarChartMain';
import PageBarChartStacked from '@/app/components/BarChart/design/PageBarChartStacked';
import PageBarChartStyling from '@/app/components/BarChart/design/PageBarChartStyling';
import PageBarChartAccessibility from '@/app/components/BarChart/design/PageBarChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageBarChartContentProps = {
  mainDemoCode: string;
};

export default function PageBarChartContent(props: PageBarChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageBarChartTocConstants}>
      <PageBarChartArticle />
      <PageBarChartMain code={props.mainDemoCode} />
      <PageBarChartAnatomy />
      <PageBarChartGrouped />
      <PageBarChartStacked />
      <PageBarChartHorizontal />
      <PageBarChartStacked />
      <PageBarChartComparison />
      <PageBarChartKpi />
      <PageBarChartCustomTooltip />
      <PageBarChartStyling />
      <PageBarChartAccessibility />
      <PageBarChartApi />
    </Content>
  );
}
