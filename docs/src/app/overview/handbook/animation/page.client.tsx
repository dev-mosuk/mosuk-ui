'use client';

import PageHandbookAnimationContent from '@/app/overview/handbook/animation/content/PageHandbookAnimationContent';
import classNames from 'classnames';

export default function PageHandbookAnimationClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookAnimationContent />
    </section>
  );
}