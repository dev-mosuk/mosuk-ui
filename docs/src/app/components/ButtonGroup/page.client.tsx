'use client';

import PageButtonGroupContent from '@/app/components/ButtonGroup/content/PageButtonGroupContent';
import classNames from 'classnames';

type PageButtonGroupClientProps = {
  mainDemoCode: string;
};

export default function PageButtonGroupClient(props: PageButtonGroupClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageButtonGroupContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
