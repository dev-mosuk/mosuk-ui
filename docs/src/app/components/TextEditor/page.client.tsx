'use client';

import PageTextEditorContent from '@/app/components/TextEditor/content/PageTextEditorContent';
import classNames from 'classnames';

type PageTextEditorClientProps = {
  mainDemoCode: string;
};

export default function PageTextEditorClient(props: PageTextEditorClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageTextEditorContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
