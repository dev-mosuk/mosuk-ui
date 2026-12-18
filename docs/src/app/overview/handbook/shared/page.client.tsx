'use client';

import PageHandbookSharedContent from '@/app/overview/handbook/shared/content/PageHandbookSharedContent';
import classNames from 'classnames';

export default function PageHandbookSharedClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookSharedContent />
    </section>
  );
}
