'use client';

import PageHandbookCompositionContent from '@/app/overview/handbook/composition/content/PageHandbookCompositionContent';
import classNames from 'classnames';

export default function PageHandbookCompositionClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookCompositionContent />
    </section>
  );
}