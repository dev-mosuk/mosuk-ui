'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageImageImageConstants } from '@/app/components/Image/constants/PageImageImage.constant';
import { PageImageLoadingConstants } from '@/app/components/Image/constants/PageImageLoading.constant';
import classNames from 'classnames';
import { Image } from '@mosuk/ui/components/Image';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageImageLoading() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='loading' className='scroll-mt-14'>
        Loading
      </Typography>

      <Demo>
        <PageImageLoadingPreview />
        <PageImageLoadingCode />
      </Demo>
    </Section>
  );
}

function PageImageLoadingPreview() {
  // 0. Данные
  const modes = PageImageLoadingConstants;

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
          isLoading
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Image size={32} isLoading={item.isLoading}>
                  <Image.Loader />
                  <Image.View
                    src={PageImageImageConstants}
                    alt='Логотип'
                  />
                  <Image.Fallback>IMG</Image.Fallback>
                </Image>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.name}
                </Typography>
              </div>
            </li>

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageImageLoadingCode() {
  const code = `
export function Example() {
  return (
    <Image size={32} isLoading={true}>
      <Image.Loader />
      <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      <Image.Fallback>IMG</Image.Fallback>
    </Image>
  );
}`;

  return <Demo.Code language='tsx' code={code} />;
}
