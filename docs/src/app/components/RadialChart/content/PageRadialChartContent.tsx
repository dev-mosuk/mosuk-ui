'use client';

import { PageRadialChartTocConstants } from '@/app/components/RadialChart/constants/PageRadialChartToc.constant';
import PageRadialChartAnatomy from '@/app/components/RadialChart/design/PageRadialChartAnatomy';
import PageRadialChartApi from '@/app/components/RadialChart/design/PageRadialChartApi';
import PageRadialChartArticle from '@/app/components/RadialChart/design/PageRadialChartArticle';
import PageRadialChartGauge from '@/app/components/RadialChart/design/PageRadialChartGauge';
import PageRadialChartGaugeGrid from '@/app/components/RadialChart/design/PageRadialChartGaugeGrid';
import PageRadialChartMain from '@/app/components/RadialChart/design/PageRadialChartMain';
import PageRadialChartProgressRing from '@/app/components/RadialChart/design/PageRadialChartProgressRing';
import PageRadialChartWithLegend from '@/app/components/RadialChart/design/PageRadialChartWithLegend';
import PageRadialChartStyling from '@/app/components/RadialChart/design/PageRadialChartStyling';
import PageRadialChartAccessibility from '@/app/components/RadialChart/design/PageRadialChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageRadialChartContentProps = {
  mainDemoCode: string;
};

export default function PageRadialChartContent(props: PageRadialChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageRadialChartTocConstants}>
      <PageRadialChartArticle />
      <PageRadialChartMain code={props.mainDemoCode} />
      <PageRadialChartAnatomy />
      <PageRadialChartGauge />
      <PageRadialChartProgressRing />
      <PageRadialChartGaugeGrid />
      <PageRadialChartWithLegend />
      <PageRadialChartStyling />
      <PageRadialChartAccessibility />
      <PageRadialChartApi />
    </Content>
  );
}
