'use client';

import PagePopoverContent from '@/app/components/Popover/content/PagePopoverContent';
import classNames from 'classnames';

type PagePopoverClientProps = {
  mainDemoCode: string;
};

export default function PagePopoverClient(props: PagePopoverClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PagePopoverContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
