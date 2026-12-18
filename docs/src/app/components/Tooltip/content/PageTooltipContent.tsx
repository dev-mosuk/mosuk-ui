'use client';

import { PageTooltipTocConstants } from '@/app/components/Tooltip/constants/PageTooltipToc.constant';
import PageTooltipAnatomy from '@/app/components/Tooltip/design/PageTooltipAnatomy';
import PageTooltipAccessibility from '@/app/components/Tooltip/design/PageTooltipAccessibility';
import PageTooltipStyling from '@/app/components/Tooltip/design/PageTooltipStyling';
import PageTooltipApi from '@/app/components/Tooltip/design/PageTooltipApi';
import PageTooltipArrow from '@/app/components/Tooltip/design/PageTooltipArrow';
import PageTooltipArticle from '@/app/components/Tooltip/design/PageTooltipArticle';
import PageTooltipAs from '@/app/components/Tooltip/design/PageTooltipAs';
import PageTooltipDelay from '@/app/components/Tooltip/design/PageTooltipDelay';
import PageTooltipMain from '@/app/components/Tooltip/design/PageTooltipMain';
import PageTooltipPlacement from '@/app/components/Tooltip/design/PageTooltipPlacement';
import PageTooltipVariant from '@/app/components/Tooltip/design/PageTooltipVariant';
import { Content } from '@/shared/app/components/Content';

type PageTooltipContentProps = {
  mainDemoCode: string;
};

export default function PageTooltipContent(props: PageTooltipContentProps) {
  return (
    <Content toc={PageTooltipTocConstants}>
      <PageTooltipArticle />
      <PageTooltipMain code={props.mainDemoCode} />
      <PageTooltipAnatomy />
      <PageTooltipVariant />
      <PageTooltipAs />
      <PageTooltipPlacement />
      <PageTooltipArrow />
      <PageTooltipDelay />
      <PageTooltipStyling />
      <PageTooltipAccessibility />
      <PageTooltipApi />
    </Content>
  );
}
