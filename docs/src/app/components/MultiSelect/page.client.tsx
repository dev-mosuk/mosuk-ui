'use client';

import PageMultiSelectContent from '@/app/components/MultiSelect/content/PageMultiSelectContent';
import classNames from 'classnames';

type PageMultiSelectClientProps = {
  mainDemoCode: string;
};

export default function PageMultiSelectClient(props: PageMultiSelectClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageMultiSelectContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
