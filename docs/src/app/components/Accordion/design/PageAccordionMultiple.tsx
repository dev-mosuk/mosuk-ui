'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageAccordionItemsConstants } from '@/app/components/Accordion/constants/PageAccordionItems.constant';
import PageAccordionItemList from '@/app/components/Accordion/design/PageAccordionItemList';
import classNames from 'classnames';
import { Accordion } from '@mosuk/ui/components/Accordion';
import { ChevronRight } from 'lucide-react';

export default function PageAccordionMultiple() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='multiple' className='scroll-mt-14'>
        Multiple
      </Typography>

      <Demo>
        <PageAccordionMultiplePreview />
        <PageAccordionMultipleCode />
      </Demo>
    </Section>
  );
}

function PageAccordionMultiplePreview() {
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
        multiple
        defaultValue={['description', 'features']}
        className={classNames('w-full max-w-md')}
      >
        <PageAccordionItemList items={items} />
      </Accordion>
    </Demo.Preview>
  );
}

function PageAccordionMultipleCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Accordion multiple defaultValue={['description', 'features']}>
      <Accordion.Item value='description' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Подробнее о товаре</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Каркас из массива, обивка съёмная.</p>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value='features' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Характеристики</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Ширина 180 см</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
