'use client';

import PageHandbookContent from '@/app/overview/handbook/content/PageHandbookContent';
import classNames from 'classnames';

export default function PageHandbookClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookContent />
    </section>
  );
}
