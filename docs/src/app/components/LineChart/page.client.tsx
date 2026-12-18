'use client';

import PageLineChartContent from '@/app/components/LineChart/content/PageLineChartContent';
import classNames from 'classnames';

type PageLineChartClientProps = {
  mainDemoCode: string;
};

export default function PageLineChartClient(props: PageLineChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageLineChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
