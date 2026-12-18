'use client';

import PageStorageCookieContent from '@/app/services/StorageCookie/content/PageStorageCookieContent';
import classNames from 'classnames';

type PageStorageCookieClientProps = {
  mainDemoCode: string;
};

export default function PageStorageCookieClient(props: PageStorageCookieClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageStorageCookieContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
