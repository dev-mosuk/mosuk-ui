'use client';

import PageContainerSizeContent from '@/app/hooks/ContainerSize/content/PageContainerSizeContent';
import classNames from 'classnames';

type PageContainerSizeClientProps = {
  mainDemoCode: string;
};

export default function PageContainerSizeClient(props: PageContainerSizeClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageContainerSizeContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
