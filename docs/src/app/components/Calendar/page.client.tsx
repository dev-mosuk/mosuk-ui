'use client';

import PageCalendarContent from '@/app/components/Calendar/content/PageCalendarContent';
import classNames from 'classnames';

type PageCalendarClientProps = {
  mainDemoCode: string;
};

export default function PageCalendarClient(props: PageCalendarClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageCalendarContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
