'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageVariantConstants } from '@/app/components/Image/constants/PageImageVariant.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variants
      </Typography>

      <Demo>
        <PageImageVariantPreview />
        <PageImageVariantCode />
      </Demo>
    </Section>
  );
}

function PageImageVariantPreview() {
  // 0. Данные
  const variants = PageImageVariantConstants;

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
                <Image size={32} variant={item.variant}>
                  <Image.Loader />
                  <Image.View src={null} alt='' />
                </Image>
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

function PageImageVariantCode() {
  const code = `
export function Example() {
  return (
    <>
      <Image size={32} variant='primary'>
        <Image.Loader />
                  <Image.View src={null} alt='' />
      </Image>

      <Image size={32} variant='secondary'>
        <Image.Loader />
                  <Image.View src={null} alt='' />
      </Image>

      <Image size={32} variant='tertiary'>
        <Image.Loader />
                  <Image.View src={null} alt='' />
      </Image>
    </>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
