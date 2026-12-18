'use client';

import PageYandexMetrikaContent from '@/app/providers/YandexMetrika/content/PageYandexMetrikaContent';
import classNames from 'classnames';

type PageYandexMetrikaClientProps = {
  mainDemoCode: string;
};

export default function PageYandexMetrikaClient(props: PageYandexMetrikaClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageYandexMetrikaContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
