'use client';

import PageTooltipContent from '@/app/components/Tooltip/content/PageTooltipContent';
import classNames from 'classnames';

type PageTooltipClientProps = {
  mainDemoCode: string;
};

export default function PageTooltipClient(props: PageTooltipClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTooltipContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
