'use client';

import { PageSectionTocConstants } from '@/app/components/Section/constants/PageSectionToc.constant';
import PageSectionAnatomy from '@/app/components/Section/design/PageSectionAnatomy';
import PageSectionAccessibility from '@/app/components/Section/design/PageSectionAccessibility';
import PageSectionStyling from '@/app/components/Section/design/PageSectionStyling';
import PageSectionApi from '@/app/components/Section/design/PageSectionApi';
import PageSectionArticle from '@/app/components/Section/design/PageSectionArticle';
import PageSectionAs from '@/app/components/Section/design/PageSectionAs';
import PageSectionComposition from '@/app/components/Section/design/PageSectionComposition';
import PageSectionMain from '@/app/components/Section/design/PageSectionMain';
import { Content } from '@/shared/app/components/Content';

type PageSectionContentProps = {
  mainDemoCode: string;
};

export default function PageSectionContent(props: PageSectionContentProps) {
  return (
    <Content toc={PageSectionTocConstants}>
      <PageSectionArticle />
      <PageSectionMain code={props.mainDemoCode} />
      <PageSectionAnatomy />
      <PageSectionAs />
      <PageSectionComposition />
      <PageSectionStyling />
      <PageSectionAccessibility />
      <PageSectionApi />
    </Content>
  );
}
