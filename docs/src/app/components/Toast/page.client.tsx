'use client';

import PageToastContent from '@/app/components/Toast/content/PageToastContent';
import classNames from 'classnames';

type PageToastClientProps = {
  mainDemoCode: string;
};

export default function PageToastClient(props: PageToastClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageToastContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
