'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextareaAsConstants } from '@/app/components/Textarea/constants/PageTextareaAs.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextareaAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        Полиморфность
      </Typography>

      <Demo>
        <PageTextareaAsPreview />
        <PageTextareaAsCode />
      </Demo>
    </Section>
  );
}

function PageTextareaAsPreview() {
  // 0. Данные
  const variants = PageTextareaAsConstants;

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
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Textarea
                  as={item.as}
                  size={9}
                  variant='outline'
                  rows={3}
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

function PageTextareaAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Textarea
      as='textarea'
      size={9}
      variant='outline'
      rows={3}
      placeholder='textarea'
    />
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
