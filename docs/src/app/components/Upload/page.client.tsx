'use client';

import PageUploadContent from '@/app/components/Upload/content/PageUploadContent';
import classNames from 'classnames';

type PageUploadClientProps = {
  mainDemoCode: string;
};

export default function PageUploadClient(props: PageUploadClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageUploadContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
