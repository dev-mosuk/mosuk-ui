'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAccordionItemsConstants } from '@/app/components/Accordion/constants/PageAccordionItems.constant';
import PageAccordionItemList from '@/app/components/Accordion/design/PageAccordionItemList';
import classNames from 'classnames';
import { Accordion } from '@mosuk/ui/components/Accordion';
import { ChevronRight } from 'lucide-react';

type PageAccordionMainProps = {
  code: string;
};

export default function PageAccordionMain(props: PageAccordionMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>
        Accordion
      </Typography>

      <Demo>
        <PageAccordionMainPreview />
        <PageAccordionMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageAccordionMainPreview() {
  // 0. Данные
  const items = PageAccordionItemsConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-start',
        'h-fit min-h-80',
        'p-8',
      )}
    >
      <Accordion
        defaultValue={['description']}
        className={classNames('w-full max-w-md')}
      >
        <PageAccordionItemList items={items} />
      </Accordion>
    </Demo.Preview>
  );
}

function PageAccordionMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
