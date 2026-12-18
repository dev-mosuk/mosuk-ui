'use client';

import PageHandbookFormsContent from '@/app/overview/handbook/forms/content/PageHandbookFormsContent';
import classNames from 'classnames';

export default function PageHandbookFormsClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookFormsContent />
    </section>
  );
}