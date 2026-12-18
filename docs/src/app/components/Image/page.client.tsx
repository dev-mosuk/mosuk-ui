'use client';

import PageImageContent from '@/app/components/Image/content/PageImageContent';
import classNames from 'classnames';

type PageImageClientProps = {
  mainDemoCode: string;
};

export default function PageImageClient(props: PageImageClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageImageContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
