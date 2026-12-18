'use client';

import { PageSpecificationsTocConstants } from '@/app/components/Specifications/constants/PageSpecificationsToc.constant';
import PageSpecificationsAnatomy from '@/app/components/Specifications/design/PageSpecificationsAnatomy';
import PageSpecificationsA11y from '@/app/components/Specifications/design/PageSpecificationsA11y';
import PageSpecificationsStyling from '@/app/components/Specifications/design/PageSpecificationsStyling';
import PageSpecificationsApi from '@/app/components/Specifications/design/PageSpecificationsApi';
import PageSpecificationsArticle from '@/app/components/Specifications/design/PageSpecificationsArticle';
import PageSpecificationsMain from '@/app/components/Specifications/design/PageSpecificationsMain';
import PageSpecificationsSkeleton from '@/app/components/Specifications/design/PageSpecificationsSkeleton';
import { Content } from '@/shared/app/components/Content';

type PageSpecificationsContentProps = {
  mainDemoCode: string;
};

export default function PageSpecificationsContent(props: PageSpecificationsContentProps) {
  return (
    <Content toc={PageSpecificationsTocConstants}>
      <PageSpecificationsArticle />
      <PageSpecificationsMain code={props.mainDemoCode} />
      <PageSpecificationsAnatomy />
      <PageSpecificationsSkeleton />
      <PageSpecificationsStyling />
      <PageSpecificationsA11y />
      <PageSpecificationsApi />
    </Content>
  );
}
