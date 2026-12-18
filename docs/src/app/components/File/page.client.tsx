'use client';

import PageFileContent from '@/app/components/File/content/PageFileContent';
import classNames from 'classnames';

type PageFileClientProps = {
  mainDemoCode: string;
};

export default function PageFileClient(props: PageFileClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageFileContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
