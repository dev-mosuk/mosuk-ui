'use client';

import { PageChipTocConstants } from '@/app/components/Chip/constants/PageChipToc.constant';
import PageChipActive from '@/app/components/Chip/design/PageChipActive';
import PageChipAnatomy from '@/app/components/Chip/design/PageChipAnatomy';
import PageChipAnimation from '@/app/components/Chip/design/PageChipAnimation';
import PageChipA11y from '@/app/components/Chip/design/PageChipA11y';
import PageChipStyling from '@/app/components/Chip/design/PageChipStyling';
import PageChipApi from '@/app/components/Chip/design/PageChipApi';
import PageChipArticle from '@/app/components/Chip/design/PageChipArticle';
import PageChipAs from '@/app/components/Chip/design/PageChipAs';
import PageChipColor from '@/app/components/Chip/design/PageChipColor';
import PageChipDisabled from '@/app/components/Chip/design/PageChipDisabled';
import PageChipFormat from '@/app/components/Chip/design/PageChipFormat';
import PageChipMain from '@/app/components/Chip/design/PageChipMain';
import PageChipSize from '@/app/components/Chip/design/PageChipSize';
import PageChipVariant from '@/app/components/Chip/design/PageChipVariant';
import { Content } from '@/shared/app/components/Content';

type PageChipContentProps = {
  mainDemoCode: string;
};

export default function PageChipContent(props: PageChipContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageChipTocConstants}>
      <PageChipArticle />
      <PageChipMain code={props.mainDemoCode} />
      <PageChipAnatomy />
      <PageChipVariant />
      <PageChipColor />
      <PageChipFormat />
      <PageChipSize />
      <PageChipAnimation />
      <PageChipActive />
      <PageChipDisabled />
      <PageChipAs />
      <PageChipStyling />
      <PageChipA11y />
      <PageChipApi />
    </Content>
  );
}
