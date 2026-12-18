'use client';

import PageQuickStartContent from '@/app/overview/quick-start/content/PageQuickStartContent';
import classNames from 'classnames';

export default function PageQuickStartClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageQuickStartContent />
    </section>
  );
}
