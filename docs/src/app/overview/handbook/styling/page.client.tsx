'use client';

import PageHandbookStylingContent from '@/app/overview/handbook/styling/content/PageHandbookStylingContent';
import classNames from 'classnames';

export default function PageHandbookStylingClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookStylingContent />
    </section>
  );
}
