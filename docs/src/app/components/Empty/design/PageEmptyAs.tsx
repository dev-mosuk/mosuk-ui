'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyAsConstants } from '@/app/components/Empty/constants/PageEmptyAs.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        Полиморфность
      </Typography>

      <Demo>
        <PageEmptyAsPreview />
        <PageEmptyAsCode />
      </Demo>
    </Section>
  );
}

function PageEmptyAsPreview() {
  // 0. Данные
  const variants = PageEmptyAsConstants;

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
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Empty
                  as={item.as as any}
                  press={item.as === 'section' ? 'none' : 'scale'}
                  className={classNames(
                    'w-full max-w-xl',
                    'h-56',
                    'text-left',
                    item.as !== 'section' && 'cursor-pointer',
                  )}
                  {...(item.as === 'a' ? { href: '#' } : {})}
                  {...(item.as === 'button' ? { type: 'button' } : {})}
                >
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>{item.name}</Empty.Subject>
                  <Empty.Comment>Оболочка как {item.asHint}</Empty.Comment>
                </Empty>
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

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageEmptyAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Empty className={classNames('h-56')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>Section</Empty.Subject>
        <Empty.Comment>Оболочка как {'<section>'}</Empty.Comment>
      </Empty>

      <Empty
        as='button'
        type='button'
        press='scale'
        className={classNames('h-56', 'cursor-pointer')}
      >
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>Кнопка</Empty.Subject>
        <Empty.Comment>Оболочка как {'<button>'}</Empty.Comment>
      </Empty>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
