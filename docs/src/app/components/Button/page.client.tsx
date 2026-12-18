'use client';

import PageButtonContent from '@/app/components/Button/content/PageButtonContent';
import classNames from 'classnames';

type PageButtonClientProps = {
  mainDemoCode: string;
};

export default function PageButtonClient(props: PageButtonClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageButtonContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
