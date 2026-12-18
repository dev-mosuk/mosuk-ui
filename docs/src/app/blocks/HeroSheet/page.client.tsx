'use client';

import PageHeroSheetContent from '@/app/blocks/HeroSheet/content/PageHeroSheetContent';
import classNames from 'classnames';

type PageHeroSheetClientProps = {
  mainDemoCode: string;
};

export default function PageHeroSheetClient(props: PageHeroSheetClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageHeroSheetContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
