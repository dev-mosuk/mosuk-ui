'use client';

import { PageAccordionTocConstants } from '@/app/components/Accordion/constants/PageAccordionToc.constant';
import PageAccordionAnatomy from '@/app/components/Accordion/design/PageAccordionAnatomy';
import PageAccordionApi from '@/app/components/Accordion/design/PageAccordionApi';
import PageAccordionArticle from '@/app/components/Accordion/design/PageAccordionArticle';
import PageAccordionAccessibility from '@/app/components/Accordion/design/PageAccordionAccessibility';
import PageAccordionControlled from '@/app/components/Accordion/design/PageAccordionControlled';
import PageAccordionDisabled from '@/app/components/Accordion/design/PageAccordionDisabled';
import PageAccordionStyling from '@/app/components/Accordion/design/PageAccordionStyling';
import PageAccordionMain from '@/app/components/Accordion/design/PageAccordionMain';
import PageAccordionMultiple from '@/app/components/Accordion/design/PageAccordionMultiple';
import { Content } from '@/shared/app/components/Content';

type PageAccordionContentProps = {
  mainDemoCode: string;
};

export default function PageAccordionContent(props: PageAccordionContentProps) {
  // 0. Рендер
  return (
    <Content toc={PageAccordionTocConstants}>
      <PageAccordionArticle />
      <PageAccordionMain code={props.mainDemoCode} />
      <PageAccordionAnatomy />
      <PageAccordionMultiple />
      <PageAccordionDisabled />
      <PageAccordionControlled />
      <PageAccordionStyling />
      <PageAccordionAccessibility />
      <PageAccordionApi />
    </Content>
  );
}
