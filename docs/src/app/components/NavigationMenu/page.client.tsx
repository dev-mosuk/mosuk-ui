'use client';

import PageNavigationMenuContent from '@/app/components/NavigationMenu/content/PageNavigationMenuContent';
import classNames from 'classnames';

type PageNavigationMenuClientProps = {
  mainDemoCode: string;
};

export default function PageNavigationMenuClient(props: PageNavigationMenuClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageNavigationMenuContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
