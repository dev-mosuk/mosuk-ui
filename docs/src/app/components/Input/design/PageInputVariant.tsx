'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputVariantConstants } from '@/app/components/Input/constants/PageInputVariant.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variant</Typography>

      <Demo>
        <PageInputVariantPreview />
        <PageInputVariantCode />
      </Demo>
    </Section>
  );
}

function PageInputVariantPreview() {
  // 0. Данные
  const variants = PageInputVariantConstants;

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
                <Input
                  size={9}
                  variant={item.variant}
                  placeholder={item.variant}
                  className={classNames('w-64')}
                />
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

function PageInputVariantCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input size={9} variant='primary' placeholder='primary' />
      <Input size={9} variant='secondary' placeholder='secondary' />
      <Input size={9} variant='outline' placeholder='outline' />
      <Input size={9} variant='ghost' placeholder='ghost' />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
