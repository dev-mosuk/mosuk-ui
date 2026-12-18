'use client';

import PageMarkdownContent from '@/app/components/Markdown/content/PageMarkdownContent';
import classNames from 'classnames';

type PageMarkdownClientProps = {
  mainDemoCode: string;
};

export default function PageMarkdownClient(props: PageMarkdownClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageMarkdownContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
