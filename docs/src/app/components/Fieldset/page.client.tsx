'use client';

import PageFieldsetContent from '@/app/components/Fieldset/content/PageFieldsetContent';
import classNames from 'classnames';

type PageFieldsetClientProps = {
  mainDemoCode: string;
};

export default function PageFieldsetClient(props: PageFieldsetClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageFieldsetContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
