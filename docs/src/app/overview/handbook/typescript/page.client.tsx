'use client';

import PageHandbookTypescriptContent from '@/app/overview/handbook/typescript/content/PageHandbookTypescriptContent';
import classNames from 'classnames';

export default function PageHandbookTypescriptClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHandbookTypescriptContent />
    </section>
  );
}