'use client';

import { PageBreadcrumbsTocConstants } from '@/app/components/Breadcrumbs/constants/PageBreadcrumbsToc.constant';
import PageBreadcrumbsAnatomy from '@/app/components/Breadcrumbs/design/PageBreadcrumbsAnatomy';
import PageBreadcrumbsAccessibility from '@/app/components/Breadcrumbs/design/PageBreadcrumbsAccessibility';
import PageBreadcrumbsStyling from '@/app/components/Breadcrumbs/design/PageBreadcrumbsStyling';
import PageBreadcrumbsApi from '@/app/components/Breadcrumbs/design/PageBreadcrumbsApi';
import PageBreadcrumbsArticle from '@/app/components/Breadcrumbs/design/PageBreadcrumbsArticle';
import PageBreadcrumbsAs from '@/app/components/Breadcrumbs/design/PageBreadcrumbsAs';
import PageBreadcrumbsDisabled from '@/app/components/Breadcrumbs/design/PageBreadcrumbsDisabled';
import PageBreadcrumbsMain from '@/app/components/Breadcrumbs/design/PageBreadcrumbsMain';
import PageBreadcrumbsSeparator from '@/app/components/Breadcrumbs/design/PageBreadcrumbsSeparator';
import PageBreadcrumbsSize from '@/app/components/Breadcrumbs/design/PageBreadcrumbsSize';
import PageBreadcrumbsVariant from '@/app/components/Breadcrumbs/design/PageBreadcrumbsVariant';
import { Content } from '@/shared/app/components/Content';

type PageBreadcrumbsContentProps = {
  mainDemoCode: string;
};

export default function PageBreadcrumbsContent(props: PageBreadcrumbsContentProps) {
  return (
    <Content toc={PageBreadcrumbsTocConstants}>
      <PageBreadcrumbsArticle />
      <PageBreadcrumbsMain code={props.mainDemoCode} />
      <PageBreadcrumbsAnatomy />
      <PageBreadcrumbsSize />
      <PageBreadcrumbsVariant />
      <PageBreadcrumbsSeparator />
      <PageBreadcrumbsDisabled />
      <PageBreadcrumbsAs />
      <PageBreadcrumbsStyling />
      <PageBreadcrumbsAccessibility />
      <PageBreadcrumbsApi />
    </Content>
  );
}
