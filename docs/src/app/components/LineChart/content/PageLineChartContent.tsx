'use client';

import { PageLineChartTocConstants } from '@/app/components/LineChart/constants/PageLineChartToc.constant';
import PageLineChartAnatomy from '@/app/components/LineChart/design/PageLineChartAnatomy';
import PageLineChartApi from '@/app/components/LineChart/design/PageLineChartApi';
import PageLineChartArticle from '@/app/components/LineChart/design/PageLineChartArticle';
import PageLineChartCustomTooltip from '@/app/components/LineChart/design/PageLineChartCustomTooltip';
import PageLineChartDashed from '@/app/components/LineChart/design/PageLineChartDashed';
import PageLineChartKpi from '@/app/components/LineChart/design/PageLineChartKpi';
import PageLineChartMain from '@/app/components/LineChart/design/PageLineChartMain';
import PageLineChartMulti from '@/app/components/LineChart/design/PageLineChartMulti';
import PageLineChartMultiColors from '@/app/components/LineChart/design/PageLineChartMultiColors';
import PageLineChartSparkline from '@/app/components/LineChart/design/PageLineChartSparkline';
import PageLineChartStats from '@/app/components/LineChart/design/PageLineChartStats';
import PageLineChartWithDots from '@/app/components/LineChart/design/PageLineChartWithDots';
import PageLineChartStyling from '@/app/components/LineChart/design/PageLineChartStyling';
import PageLineChartAccessibility from '@/app/components/LineChart/design/PageLineChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageLineChartContentProps = {
  mainDemoCode: string;
};

export default function PageLineChartContent(props: PageLineChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageLineChartTocConstants}>
      <PageLineChartArticle />
      <PageLineChartMain code={props.mainDemoCode} />
      <PageLineChartAnatomy />
      <PageLineChartMulti />
      <PageLineChartMultiColors />
      <PageLineChartWithDots />
      <PageLineChartDashed />
      <PageLineChartSparkline />
      <PageLineChartKpi />
      <PageLineChartStats />
      <PageLineChartCustomTooltip />
      <PageLineChartStyling />
      <PageLineChartAccessibility />
      <PageLineChartApi />
    </Content>
  );
}
