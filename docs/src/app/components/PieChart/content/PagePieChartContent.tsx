'use client';

import { PagePieChartTocConstants } from '@/app/components/PieChart/constants/PagePieChartToc.constant';
import PagePieChartAnatomy from '@/app/components/PieChart/design/PagePieChartAnatomy';
import PagePieChartApi from '@/app/components/PieChart/design/PagePieChartApi';
import PagePieChartArticle from '@/app/components/PieChart/design/PagePieChartArticle';
import PagePieChartCustomTooltip from '@/app/components/PieChart/design/PagePieChartCustomTooltip';
import PagePieChartDonut from '@/app/components/PieChart/design/PagePieChartDonut';
import PagePieChartDonutWithContent from '@/app/components/PieChart/design/PagePieChartDonutWithContent';
import PagePieChartDonutWithLabel from '@/app/components/PieChart/design/PagePieChartDonutWithLabel';
import PagePieChartMain from '@/app/components/PieChart/design/PagePieChartMain';
import PagePieChartNested from '@/app/components/PieChart/design/PagePieChartNested';
import PagePieChartWithBreakdown from '@/app/components/PieChart/design/PagePieChartWithBreakdown';
import PagePieChartStyling from '@/app/components/PieChart/design/PagePieChartStyling';
import PagePieChartAccessibility from '@/app/components/PieChart/design/PagePieChartAccessibility';
import { Content } from '@/shared/app/components/Content';

type PagePieChartContentProps = {
  mainDemoCode: string;
};

export default function PagePieChartContent(props: PagePieChartContentProps) {
  // 0. Рендер
  return (
    <Content toc={PagePieChartTocConstants}>
      <PagePieChartArticle />
      <PagePieChartMain code={props.mainDemoCode} />
      <PagePieChartAnatomy />
      <PagePieChartDonut />
      <PagePieChartDonutWithLabel />
      <PagePieChartDonutWithContent />
      <PagePieChartNested />
      <PagePieChartWithBreakdown />
      <PagePieChartCustomTooltip />
      <PagePieChartStyling />
      <PagePieChartAccessibility />
      <PagePieChartApi />
    </Content>
  );
}
