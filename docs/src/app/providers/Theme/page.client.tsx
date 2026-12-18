'use client';

import PageThemeContent from '@/app/providers/Theme/content/PageThemeContent';
import classNames from 'classnames';

type PageThemeClientProps = {
  mainDemoCode: string;
};

export default function PageThemeClient(props: PageThemeClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageThemeContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
