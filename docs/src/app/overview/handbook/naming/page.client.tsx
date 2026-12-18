'use client';

import PageHandbookNamingContent from '@/app/overview/handbook/naming/content/PageHandbookNamingContent';
import classNames from 'classnames';

export default function PageHandbookNamingClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookNamingContent />
    </section>
  );
}
