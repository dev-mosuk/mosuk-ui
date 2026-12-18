'use client';

import PageDialogContent from '@/app/components/Dialog/content/PageDialogContent';
import classNames from 'classnames';

type PageDialogClientProps = {
  mainDemoCode: string;
};

export default function PageDialogClient(props: PageDialogClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageDialogContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
