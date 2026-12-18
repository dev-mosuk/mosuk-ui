'use client';

import PageCheckboxContent from '@/app/components/Checkbox/content/PageCheckboxContent';
import classNames from 'classnames';

type PageCheckboxClientProps = {
  mainDemoCode: string;
};

export default function PageCheckboxClient(props: PageCheckboxClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageCheckboxContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
