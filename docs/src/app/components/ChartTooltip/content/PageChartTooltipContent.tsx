'use client';

import { PageChartTooltipTocConstants } from '@/app/components/ChartTooltip/constants/PageChartTooltipToc.constant';
import PageChartTooltipAnatomy from '@/app/components/ChartTooltip/design/PageChartTooltipAnatomy';
import PageChartTooltipApi from '@/app/components/ChartTooltip/design/PageChartTooltipApi';
import PageChartTooltipArticle from '@/app/components/ChartTooltip/design/PageChartTooltipArticle';
import PageChartTooltipAutoContent from '@/app/components/ChartTooltip/design/PageChartTooltipAutoContent';
import PageChartTooltipChartColors from '@/app/components/ChartTooltip/design/PageChartTooltipChartColors';
import PageChartTooltipCustomFormatters from '@/app/components/ChartTooltip/design/PageChartTooltipCustomFormatters';
import PageChartTooltipInactive from '@/app/components/ChartTooltip/design/PageChartTooltipInactive';
import PageChartTooltipLineIndicator from '@/app/components/ChartTooltip/design/PageChartTooltipLineIndicator';
import PageChartTooltipMain from '@/app/components/ChartTooltip/design/PageChartTooltipMain';
import PageChartTooltipNoHeader from '@/app/components/ChartTooltip/design/PageChartTooltipNoHeader';
import PageChartTooltipStyling from '@/app/components/ChartTooltip/design/PageChartTooltipStyling';
import PageChartTooltipAccessibility from '@/app/components/ChartTooltip/design/PageChartTooltipAccessibility';
import { Content } from '@/shared/app/components/Content';

type PageChartTooltipContentProps = {
  mainDemoCode: string;
};

export default function PageChartTooltipContent(props: PageChartTooltipContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageChartTooltipTocConstants}>
      <PageChartTooltipArticle />
      <PageChartTooltipMain code={props.mainDemoCode} />
      <PageChartTooltipAnatomy />
      <PageChartTooltipAutoContent />
      <PageChartTooltipLineIndicator />
      <PageChartTooltipNoHeader />
      <PageChartTooltipChartColors />
      <PageChartTooltipInactive />
      <PageChartTooltipCustomFormatters />
      <PageChartTooltipStyling />
      <PageChartTooltipAccessibility />
      <PageChartTooltipApi />
    </Content>
  );
}
