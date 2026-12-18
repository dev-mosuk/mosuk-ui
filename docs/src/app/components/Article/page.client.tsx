'use client';

import PageArticleContent from '@/app/components/Article/content/PageArticleContent';
import classNames from 'classnames';

type PageArticleClientProps = {
  mainDemoCode: string;
};

export default function PageArticleClient(props: PageArticleClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageArticleContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
