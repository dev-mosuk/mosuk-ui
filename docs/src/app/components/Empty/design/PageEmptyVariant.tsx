'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyVariantConstants } from '@/app/components/Empty/constants/PageEmptyVariant.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageEmptyVariantPreview />
        <PageEmptyVariantCode />
      </Demo>
    </Section>
  );
}

function PageEmptyVariantPreview() {
  // 0. Данные
  const variants = PageEmptyVariantConstants;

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
          variant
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
                  variant={item.variant}
                  className={classNames('w-full max-w-xl', 'h-56')}
                >
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>Пока пусто</Empty.Subject>
                  <Empty.Comment>Вариант {item.variant}</Empty.Comment>
                  <Empty.Button>Добавить</Empty.Button>
                </Empty>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.variant}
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

function PageEmptyVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Empty variant='primary' className={classNames('h-56')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>Пока пусто</Empty.Subject>
        <Empty.Comment>Вариант primary</Empty.Comment>
        <Empty.Button>Добавить</Empty.Button>
      </Empty>

      <Empty variant='ghost' className={classNames('h-56')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>Пока пусто</Empty.Subject>
        <Empty.Comment>Вариант ghost</Empty.Comment>
        <Empty.Button>Добавить</Empty.Button>
      </Empty>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
