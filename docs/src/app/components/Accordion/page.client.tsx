'use client';

import PageAccordionContent from '@/app/components/Accordion/content/PageAccordionContent';
import classNames from 'classnames';

type PageAccordionClientProps = {
  mainDemoCode: string;
};

export default function PageAccordionClient(props: PageAccordionClientProps) {
  return (
    <section className={classNames('w-full h-full min-h-screen')}>
      <PageAccordionContent mainDemoCode={props.mainDemoCode} />
    </section>
  );
}
