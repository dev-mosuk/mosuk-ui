'use client';

import PageChipContent from '@/app/components/Chip/content/PageChipContent';
import classNames from 'classnames';

type PageChipClientProps = {
  mainDemoCode: string;
};

export default function PageChipClient(props: PageChipClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageChipContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
