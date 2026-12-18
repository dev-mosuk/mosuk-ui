'use client';

import { PageRadarChartTocConstants } from '@/app/components/RadarChart/constants/PageRadarChartToc.constant';
import PageRadarChartAnatomy from '@/app/components/RadarChart/design/PageRadarChartAnatomy';
import PageRadarChartApi from '@/app/components/RadarChart/design/PageRadarChartApi';
import PageRadarChartArticle from '@/app/components/RadarChart/design/PageRadarChartArticle';
import PageRadarChartComparison from '@/app/components/RadarChart/design/PageRadarChartComparison';
import PageRadarChartDotsOnly from '@/app/components/RadarChart/design/PageRadarChartDotsOnly';
import PageRadarChartMain from '@/app/components/RadarChart/design/PageRadarChartMain';
import PageRadarChartMultiSeries from '@/app/components/RadarChart/design/PageRadarChartMultiSeries';
import PageRadarChartWithRadiusAxis from '@/app/components/RadarChart/design/PageRadarChartWithRadiusAxis';
import PageRadarChartStyling from '@/app/components/RadarChart/design/PageRadarChartStyling';
import PageRadarChartAccessibility from '@/app/components/RadarChart/design/PageRadarChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageRadarChartContentProps = {
  mainDemoCode: string;
};

export default function PageRadarChartContent(props: PageRadarChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageRadarChartTocConstants}>
      <PageRadarChartArticle />
      <PageRadarChartMain code={props.mainDemoCode} />
      <PageRadarChartAnatomy />
      <PageRadarChartDotsOnly />
      <PageRadarChartWithRadiusAxis />
      <PageRadarChartMultiSeries />
      <PageRadarChartComparison />
      <PageRadarChartStyling />
      <PageRadarChartAccessibility />
      <PageRadarChartApi />
    </Content>
  );
}
