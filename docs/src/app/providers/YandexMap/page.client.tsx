'use client';

import PageYandexMapContent from '@/app/providers/YandexMap/content/PageYandexMapContent';
import classNames from 'classnames';

type PageYandexMapClientProps = {
  mainDemoCode: string;
};

export default function PageYandexMapClient(props: PageYandexMapClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageYandexMapContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
