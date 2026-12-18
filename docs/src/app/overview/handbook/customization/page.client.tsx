'use client';

import PageHandbookCustomizationContent from '@/app/overview/handbook/customization/content/PageHandbookCustomizationContent';
import classNames from 'classnames';

export default function PageHandbookCustomizationClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookCustomizationContent />
    </section>
  );
}