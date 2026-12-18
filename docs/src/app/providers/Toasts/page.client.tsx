'use client';

import PageToastsContent from '@/app/providers/Toasts/content/PageToastsContent';
import classNames from 'classnames';

type PageToastsClientProps = {
  mainDemoCode: string;
};

export default function PageToastsClient(props: PageToastsClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageToastsContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
