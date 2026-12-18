'use client';

import PageHandbookComponentsContent from '@/app/overview/handbook/components/content/PageHandbookComponentsContent';
import classNames from 'classnames';

export default function PageHandbookComponentsClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookComponentsContent />
    </section>
  );
}
