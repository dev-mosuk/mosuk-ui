'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextareaSizeConstants } from '@/app/components/Textarea/constants/PageTextareaSize.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextareaSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>
        Размеры
      </Typography>

      <Demo>
        <PageTextareaSizePreview />
        <PageTextareaSizeCode />
      </Demo>
    </Section>
  );
}

function PageTextareaSizePreview() {
  // 0. Данные
  const sizes = PageTextareaSizeConstants;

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
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Textarea
                  size={item.size}
                  variant='outline'
                  rows={2}
                  placeholder={item.name}
                  className={classNames('w-80')}
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTextareaSizeCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Textarea size={9} variant='outline' rows={2} placeholder='Поле' />
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
