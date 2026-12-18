'use client';

import PageAreaChartContent from '@/app/components/AreaChart/content/PageAreaChartContent';
import classNames from 'classnames';

type PageAreaChartClientProps = {
  mainDemoCode: string;
};

export default function PageAreaChartClient(props: PageAreaChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageAreaChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
