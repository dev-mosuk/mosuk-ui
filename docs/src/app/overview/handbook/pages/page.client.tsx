'use client';

import PageHandbookPagesContent from '@/app/overview/handbook/pages/content/PageHandbookPagesContent';
import classNames from 'classnames';

export default function PageHandbookPagesClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookPagesContent />
    </section>
  );
}
