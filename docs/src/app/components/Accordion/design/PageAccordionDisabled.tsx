'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Accordion } from '@mosuk/ui/components/Accordion';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react';

export default function PageAccordionDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageAccordionDisabledPreview />
        <PageAccordionDisabledCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { value: 'a', title: 'Активная секция', content: 'Эту панель можно открыть.' },
  {
    value: 'b',
    title: 'Отключённая секция',
    content: 'Недоступна.',
    isDisabled: true,
  },
  { value: 'c', title: 'Ещё одна', content: 'Тоже активна.' },
] as const;

function PageAccordionDisabledPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-start',
        'h-fit min-h-64',
        'p-8',
      )}
    >
      <Accordion
        defaultValue={['a']}
        className={classNames('w-full max-w-md')}
      >
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <Accordion.Item
              value={item.value}
              isDisabled={'isDisabled' in item ? item.isDisabled : undefined}
              className={classNames('py-4 first:pt-0 last:pb-0')}
            >
              <Accordion.Header>
                <span
                  className={classNames(
                    'text-sm',
                    'font-normal',
                    'leading-relaxed',
                    'select-none',
                  )}
                >
                  {item.title}
                </span>
                <ChevronRight
                  aria-hidden
                  strokeWidth={2}
                  className={classNames('size-4 min-w-4 min-h-4')}
                />
              </Accordion.Header>
              <Accordion.Content isShadow className={classNames('pt-1')}>
                <p
                  className={classNames(
                    'text-xs',
                    'font-light',
                    'leading-relaxed',
                  )}
                >
                  {item.content}
                </p>
              </Accordion.Content>
            </Accordion.Item>
            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </Accordion>
    </Demo.Preview>
  );
}

function PageAccordionDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Accordion defaultValue={['a']}>
      <Accordion.Item value='a' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Активная секция</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Эту панель можно открыть.</p>
        </Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value='b' isDisabled className={classNames('py-4')}>
        <Accordion.Header>
          <span>Отключённая секция</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Недоступна.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
