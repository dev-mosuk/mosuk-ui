'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAccordionItemsConstants } from '@/app/components/Accordion/constants/PageAccordionItems.constant';
import PageAccordionItemList from '@/app/components/Accordion/design/PageAccordionItemList';
import classNames from 'classnames';
import { Accordion } from '@mosuk/ui/components/Accordion';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function PageAccordionControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageAccordionControlledPreview />
        <PageAccordionControlledCode />
      </Demo>
    </Section>
  );
}

function PageAccordionControlledPreview() {
  // 0. Данные
  const items = PageAccordionItemsConstants;
  const [value, setValue] = useState<string[]>(['description']);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-start gap-3',
        'h-fit min-h-80',
        'p-8',
      )}
    >
      <Accordion
        value={value}
        onValueChange={(next) => setValue(next as string[])}
        className={classNames('w-full max-w-md')}
      >
        <PageAccordionItemList items={items} />
      </Accordion>

      <Typography variant='tertiary' type='p3'>
        value: {value.join(', ') || '[]'}
      </Typography>
    </Demo.Preview>
  );
}

function PageAccordionControlledCode() {
  // 0. Данные
  const code = `
export function Example() {
  const [value, setValue] = useState(['description']);

  return (
    <Accordion
      value={value}
      onValueChange={(next) => setValue(next as string[])}
    >
      <Accordion.Item value='description' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Подробнее о товаре</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Каркас из массива, обивка съёмная.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
