'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCardAsConstants } from '@/app/components/Card/constants/PageCardAs.constant';
import classNames from 'classnames';
import { Card } from '@mosuk/ui/components/Card';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCardAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>Полиморфность</Typography>

      <Demo>
        <PageCardAsPreview />
        <PageCardAsCode />
      </Demo>
    </Section>
  );
}

function PageCardAsPreview() {
  // 0. Данные
  const variants = PageCardAsConstants;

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
                <Card
                  as={item.as as any}
                  press={item.as === 'div' ? 'none' : 'scale'}
                  className={classNames(
                    'w-full max-w-80',
                    'text-left',
                    item.as !== 'div' && 'cursor-pointer',
                  )}
                  {...(item.as === 'a' ? { href: '#' } : {})}
                >
                  <Typography type='p1'>{item.name}</Typography>
                  <Typography type='p3'>Оболочка как {item.asHint}</Typography>
                </Card>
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

function PageCardAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Card className={classNames('w-80')}>
        <Typography type="p1">Div</Typography>
        <Typography type="p3">Оболочка как {'<div>'}</Typography>
      </Card>

      <Card
        as='button'
        press='scale'
        className={classNames('w-80', 'text-left', 'cursor-pointer')}
      >
        <Typography type="p1">Кнопка</Typography>
        <Typography type="p3">Оболочка как {'<button>'}</Typography>
      </Card>

      <Card
        as='a'
        href='#'
        press='scale'
        className={classNames('w-80', 'text-left', 'cursor-pointer')}
      >
        <Typography type="p1">Ссылка</Typography>
        <Typography type="p3">Оболочка как {'<a>'}</Typography>
      </Card>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
