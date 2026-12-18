'use client';

import PageScreenSizeContent from '@/app/hooks/ScreenSize/content/PageScreenSizeContent';
import classNames from 'classnames';

type PageScreenSizeClientProps = {
  mainDemoCode: string;
};

export default function PageScreenSizeClient(props: PageScreenSizeClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageScreenSizeContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
