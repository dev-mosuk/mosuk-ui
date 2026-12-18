'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputGroupAsConstants } from '@/app/components/InputGroup/constants/PageInputGroupAs.constant';
import classNames from 'classnames';
import { MessageSquare } from 'lucide-react';
import { Input } from '@mosuk/ui/components/Input';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputGroupAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>As</Typography>

      <Demo>
        <PageInputGroupAsPreview />
        <PageInputGroupAsCode />
      </Demo>
    </Section>
  );
}

function PageInputGroupAsPreview() {
  // 0. Данные
  const items = PageInputGroupAsConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          Тег
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <InputGroup
                  size={9}
                  variant='outline'
                  className={classNames('w-64')}
                >
                  <InputGroup.Prefix>
                    <MessageSquare strokeWidth={1.5} />
                  </InputGroup.Prefix>
                  {item.as === 'textarea' ? (
                    <Input
                      as='textarea'
                      placeholder={item.placeholder}
                      rows={3}
                      style={{ height: 'auto', minHeight: '4.5rem' }}
                    />
                  ) : (
                    <Input as='input' placeholder={item.placeholder} />
                  )}
                </InputGroup>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageInputGroupAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>
          <MessageSquare strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input placeholder='Однострочное' />
      </InputGroup>
      <InputGroup size={9} variant='outline'>
        <InputGroup.Prefix>
          <MessageSquare strokeWidth={1.5} />
        </InputGroup.Prefix>
        <Input
          as='textarea'
          rows={3}
          placeholder='Многострочное'
          style={{ height: 'auto', minHeight: '4.5rem' }}
        />
      </InputGroup>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
