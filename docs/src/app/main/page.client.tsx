'use client';

import PageMainContent from '@/app/main/content/PageMainContent';
import classNames from 'classnames';

export default function PageMainClient() {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageMainContent />
    </section>
  );
}
