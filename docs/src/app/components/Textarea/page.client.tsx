'use client';

import PageTextareaContent from '@/app/components/Textarea/content/PageTextareaContent';
import classNames from 'classnames';

type PageTextareaClientProps = {
  mainDemoCode: string;
};

export default function PageTextareaClient(props: PageTextareaClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTextareaContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
