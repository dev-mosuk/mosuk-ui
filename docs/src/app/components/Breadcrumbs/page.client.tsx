'use client';

import PageBreadcrumbsContent from '@/app/components/Breadcrumbs/content/PageBreadcrumbsContent';
import classNames from 'classnames';

type PageBreadcrumbsClientProps = {
  mainDemoCode: string;
};

export default function PageBreadcrumbsClient(props: PageBreadcrumbsClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageBreadcrumbsContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
