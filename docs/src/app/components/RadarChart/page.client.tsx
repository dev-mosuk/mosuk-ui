'use client';

import PageRadarChartContent from '@/app/components/RadarChart/content/PageRadarChartContent';
import classNames from 'classnames';

type PageRadarChartClientProps = {
  mainDemoCode: string;
};

export default function PageRadarChartClient(props: PageRadarChartClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageRadarChartContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
