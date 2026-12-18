'use client';

import PageButtonActionsContent from '@/app/components/ButtonActions/content/PageButtonActionsContent';
import classNames from 'classnames';

type PageButtonActionsClientProps = {
  mainDemoCode: string;
};

export default function PageButtonActionsClient(props: PageButtonActionsClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageButtonActionsContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
