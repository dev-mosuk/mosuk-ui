'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTextareaVariantConstants } from '@/app/components/Textarea/constants/PageTextareaVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Textarea } from '@mosuk/ui/components/Textarea';
import { Fragment } from 'react/jsx-runtime';

export default function PageTextareaVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageTextareaVariantPreview />
        <PageTextareaVariantCode />
      </Demo>
    </Section>
  );
}

function PageTextareaVariantPreview() {
  // 0. Данные
  const variants = PageTextareaVariantConstants;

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
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Textarea
                  size={9}
                  variant={item.variant}
                  rows={2}
                  placeholder={item.variant}
                  className={classNames('w-80')}
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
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

function PageTextareaVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Textarea size={9} variant='primary' rows={2} placeholder='primary' />
      <Textarea size={9} variant='secondary' rows={2} placeholder='secondary' />
      <Textarea size={9} variant='outline' rows={2} placeholder='outline' />
      <Textarea size={9} variant='ghost' rows={2} placeholder='ghost' />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
