'use client';

import PageTbankContent from '@/app/providers/Tbank/content/PageTbankContent';
import classNames from 'classnames';

type PageTbankClientProps = {
  mainDemoCode: string;
};

export default function PageTbankClient(props: PageTbankClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTbankContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
