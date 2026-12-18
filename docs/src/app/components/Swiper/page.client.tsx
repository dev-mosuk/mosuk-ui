'use client';

import PageSwiperContent from '@/app/components/Swiper/content/PageSwiperContent';
import classNames from 'classnames';

type PageSwiperClientProps = {
  mainDemoCode: string;
};

export default function PageSwiperClient(props: PageSwiperClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageSwiperContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
