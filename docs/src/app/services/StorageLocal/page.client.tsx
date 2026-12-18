'use client';

import PageStorageLocalContent from '@/app/services/StorageLocal/content/PageStorageLocalContent';
import classNames from 'classnames';

type PageStorageLocalClientProps = {
  mainDemoCode: string;
};

export default function PageStorageLocalClient(props: PageStorageLocalClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageStorageLocalContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
